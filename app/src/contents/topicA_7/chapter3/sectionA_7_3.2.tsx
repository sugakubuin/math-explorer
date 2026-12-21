import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrfBasedMacAndCbcMac() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見た、体上の 1 次式による MAC は、情報理論的に安全でしたが、鍵を 1 回しか使えませんでした。何度も使える MAC を作るには、暗号化のときと同じく、擬似乱数的な部品に頼るのが自然です。第 2 章で学んだ擬似乱数関数（PRF）は、鍵をもたない者には、一様ランダムな関数と区別できない関数でした。ランダムな関数の値は、まだ見ていない入力に対して、まったく予測できません。これは、「新しいメッセージのタグを当てられない」という、偽造不可能性の要求と、そのまま重なります。</p>

            <p className="leading-relaxed">この節では、PRF そのものをタグとする、固定長のメッセージに対する MAC の安全性を示します。そのうえで、長いメッセージに拡張する代表的な方法である CBC-MAC を導入し、メッセージの長さが変えられるときに、それが破られる様子を観察します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PRF から作る固定長の MAC</h2>

            <p className="leading-relaxed">メッセージの長さが、いつも <InlineMath math="n" /> ビットと決まっている場合は、PRF <InlineMath math="F_k : \{0,1\}^n \to \{0,1\}^n" /> を、そのままタグ生成に使えます。検証は、受け取ったタグを、自分で計算した <InlineMath math="F_k(m)" /> と比べるだけです。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (PRF による固定長 MAC)">
                <p><InlineMath math="F" /> を、入出力が <InlineMath math="n" /> ビットの擬似乱数関数とする。<InlineMath math="m \in \{0,1\}^n" /> に対して</p>
                <BlockMath math="\mathrm{Mac}_k(m) = F_k(m)" />
                <p>と定め、検証は <InlineMath math="t = F_k(m)" /> の確認とする。このとき、この MAC は、長さ <InlineMath math="n" /> のメッセージに対して偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>偽造に成功する PPT の攻撃者 <InlineMath math="\mathcal{A}" /> から、PRF の識別器 <InlineMath math="D" /> を作る。<InlineMath math="D" /> は、与えられたオラクル <InlineMath math="\mathcal{O}" />（<InlineMath math="F_k" /> か、ランダムな関数 <InlineMath math="f" /> のどちらか）を使って、<InlineMath math="\mathcal{A}" /> を実行する。<InlineMath math="\mathcal{A}" /> の問い合わせ <InlineMath math="m_i" /> には <InlineMath math="\mathcal{O}(m_i)" /> を返す。<InlineMath math="\mathcal{A}" /> が <InlineMath math="(m, t)" /> を出力したら、<InlineMath math="m" /> が問い合わせ済みでなく、かつ <InlineMath math="\mathcal{O}(m) = t" /> のとき、1 を出力する。</p>
                <p className="mt-2"><InlineMath math="\mathcal{O} = F_k" /> のとき、<InlineMath math="D" /> が 1 を出力する確率は、<InlineMath math="\mathcal{A}" /> の偽造成功確率に等しい。<InlineMath math="\mathcal{O} = f" /> がランダムな関数のとき、問い合わせていない <InlineMath math="m" /> に対する <InlineMath math="f(m)" /> は、それまでの値と独立で一様なので、<InlineMath math="f(m) = t" /> となる確率は、ちょうど <InlineMath math="2^{-n}" /> である。したがって、</p>
                <BlockMath math="\Pr[\mathrm{Mac\text{-}forge} = 1] \le \mathrm{Adv}^{\mathrm{PRF}}_D(n) + 2^{-n}" />
                <p>が成り立つ。PRF の定義から、右辺の第 1 項は無視できる。<InlineMath math="n" /> が鍵長 <InlineMath math="n" /> の関数なので、第 2 項も無視できる。よって、偽造の確率は無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果は、長さが固定の場合だけに通用します。実際のメッセージは、長さがまちまちで、ブロック長 <InlineMath math="n" /> を、はるかに超えることもあります。次に、ブロックを 1 つずつ連鎖させて、長いメッセージを短いタグに圧縮する、CBC-MAC を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">CBC-MAC</h2>

            <p className="leading-relaxed">CBC-MAC は、第 2 章の CBC モードと同じ連鎖を使いますが、初期ベクトルを 0 に固定し、途中のブロックは出力せず、最後の 1 ブロックだけをタグとします。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (CBC-MAC)">
                <p><InlineMath math="F" /> を、<InlineMath math="n" /> ビットのブロックを扱う擬似乱数関数とする。メッセージ <InlineMath math="m = m_1 \| m_2 \| \cdots \| m_\ell" />（各 <InlineMath math="m_i" /> は <InlineMath math="n" /> ビット）に対する <b>CBC-MAC</b> は、<InlineMath math="t_0 = 0^n" /> から出発して</p>
                <BlockMath math="t_i = F_k(t_{i-1} \oplus m_i) \quad (i = 1, \ldots, \ell)" />
                <p>を計算し、最後の <InlineMath math="t_\ell" /> をタグとして出力する方式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (4 ビットブロックの CBC-MAC)">
                <p>ブロック長 <InlineMath math="n = 4" /> とし、<InlineMath math="F_k(x) = S(x \oplus k)" />、鍵 <InlineMath math="k = 0110" />（10 進で 6）とする。<InlineMath math="S" /> は、入力を 10 進で <InlineMath math="0, 1, \ldots, 15" /> と見たとき、出力が</p>
                <BlockMath math="C, 5, 6, B, 9, 0, A, D, 3, E, F, 8, 4, 7, 1, 2" />
                <p>（16 進）となる置換とする。2 ブロックのメッセージ <InlineMath math="m_1 = 0011" />（3）、<InlineMath math="m_2 = 1010" />（10）を考える。</p>
                <p className="mt-2"><InlineMath math="t_1 = S(0 \oplus 3 \oplus 6) = S(5) = 0" />、<InlineMath math="t_2 = S(0 \oplus 10 \oplus 6) = S(12) = 4" />。よって、タグは <InlineMath math="4 = 0100" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">CBC-MAC は、メッセージの長さが固定されているときは、安全であることが知られています。その証明は、各ブロックの出力が、ランダムな関数の、互いに異なる入力から作られていることを、帰納法で追うもので、少し長くなります。ここでは、結論と証明の方針を述べます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (固定長の CBC-MAC の安全性)">
                <p><InlineMath math="F" /> を擬似乱数関数、<InlineMath math="\ell" /> を、<InlineMath math="n" /> について多項式の、固定の整数とする。長さがちょうど <InlineMath math="\ell n" /> ビットのメッセージに限れば、CBC-MAC は偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="F_k" /> を、ランダムな関数 <InlineMath math="f" /> に置き換えても、PRF の安全性から、攻撃者の成功確率は、無視できる量しか変わらない。ランダムな関数 <InlineMath math="f" /> を使う CBC-MAC では、異なる 2 つのメッセージについて、連鎖の途中で入力 <InlineMath math="t_{i-1} \oplus m_i" /> が衝突しなければ、その後の出力は、独立な一様乱数になる。異なる 2 つのメッセージが、同じ入力に至る確率は、メッセージ数 <InlineMath math="q" /> の 2 乗に比例する形で、<InlineMath math="O(\ell^2 q^2 / 2^n)" /> と抑えられる。この確率は、<InlineMath math="q" /> と <InlineMath math="\ell" /> が多項式なので、無視できる。衝突がなければ、新しいメッセージのタグは一様乱数で、当てる確率は <InlineMath math="2^{-n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ところが、メッセージの長さが固定でないと、CBC-MAC は破られます。最後のタグが、それまでのブロックの情報を「使い切った」ところで、値が 1 つ分に畳まれていることを利用して、1 ブロックのタグから、2 ブロックのメッセージの正しいタグを作れるのです。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (可変長の CBC-MAC の偽造)">
                <p>1 ブロックのメッセージ <InlineMath math="m_1" /> のタグが <InlineMath math="t" /> であるとき、2 ブロックのメッセージ <InlineMath math="m_1 \| (m_1 \oplus t)" /> のタグも <InlineMath math="t" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 ブロックのメッセージ <InlineMath math="m_1" /> のタグは、<InlineMath math="t = F_k(0^n \oplus m_1) = F_k(m_1)" /> である。2 ブロックのメッセージ <InlineMath math="m_1 \| (m_1 \oplus t)" /> では、<InlineMath math="t_1 = F_k(m_1) = t" /> で、次に</p>
                <BlockMath math="t_2 = F_k(t \oplus m_1 \oplus t) = F_k(m_1) = t" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、攻撃者が、メッセージ <InlineMath math="m_1" /> の 1 回の問い合わせだけで、別のメッセージの有効なタグを手に入れられることを意味します。Example 3.2-1 の設定で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (可変長での偽造)">
                <p>Example 3.2-1 の設定で、<InlineMath math="m_1 = 1010" />（10）の 1 ブロックのタグは、<InlineMath math="t = S(10 \oplus 6) = S(12) = 4" /> である。</p>
                <p className="mt-2">攻撃者は、<InlineMath math="m_2 = m_1 \oplus t = 10 \oplus 4 = 14 = 1110" /> と定め、2 ブロックのメッセージ <InlineMath math="1010 \| 1110" /> に、タグ 4 を付ける。実際、<InlineMath math="t_1 = 4" />、<InlineMath math="t_2 = S(4 \oplus 14 \oplus 6) = S(12) = 4" /> となり、タグは一致する。鍵を知らなくても、有効な組が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">この攻撃を防ぐ標準的な方法は、2 つあります。1 つは、メッセージの先頭に、全体の長さを表すブロックを付けて、CBC-MAC を計算することです。もう 1 つは、最後のブロックだけ、別の鍵で処理する（CMAC、あるいは EMAC と呼ばれる方式）ことです。長さのブロックを付ける方式を、同じ設定で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-3 (長さを先頭に付ける)">
                <p>Example 3.2-1 の設定で、メッセージ <InlineMath math="3 \| 10" />（2 ブロック）の先頭に、ブロック数 <InlineMath math="2 = 0010" /> を付けて、3 ブロック <InlineMath math="2 \| 3 \| 10" /> の CBC-MAC を計算する。</p>
                <p className="mt-2"><InlineMath math="t_1 = S(2 \oplus 6) = S(4) = 9" />、<InlineMath math="t_2 = S(9 \oplus 3 \oplus 6) = S(12) = 4" />、<InlineMath math="t_3 = S(4 \oplus 10 \oplus 6) = S(8) = 3" />。タグは 3 である。</p>
                <p className="mt-2">この方式では、1 ブロックのメッセージ <InlineMath math="m_1" /> のタグは、<InlineMath math="1 \| m_1" /> から計算される。そのため、Proposition 3.2-1 のように、タグを他のメッセージの途中の値として再利用することができない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="CBC-MAC の使い方と注意">
                <p>CBC-MAC は、固定長のメッセージには安全ですが、可変長の場合は、先頭に長さを付けるなどの対策が必須です。ここで、長さを最後に付ける方式は、破られることが知られています。実用では、このような落とし穴を避けるために、CMAC や、次の節以降で扱う HMAC のような、可変長のメッセージを、標準で安全に扱える方式を使います。</p>
                <p className="mt-2">また、CBC-MAC と CBC モードの暗号化に、同じ鍵を使い回してはいけません。2 つの仕組みは、構造が似ているため、攻撃者が一方を利用して、他方を破れることがあるからです。MAC と暗号化には、別々の鍵を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、PRF を使った固定長の MAC と、CBC-MAC を扱い、可変長のメッセージでは、長さの扱いに注意が要ることを見ました。次の節では、鍵をもたない場面で、メッセージを短い値に圧縮するハッシュ関数と、その安全性の概念を導入します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PRF をそのままタグにすれば、固定長のメッセージに対する安全な MAC になる（Theorem 3.2-1）。</li>
                    <li>CBC-MAC は、<InlineMath math="t_i = F_k(t_{i-1} \oplus m_i)" /> の連鎖の最後を、タグとする（Definition 3.2-1）。</li>
                    <li>長さが固定なら CBC-MAC は安全だが（Theorem 3.2-2）、可変長では、1 ブロックのタグから 2 ブロックの偽造ができる（Proposition 3.2-1）。</li>
                    <li>対策は、先頭に長さを付けることや、CMAC のように最後だけ別の鍵を使うことである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
