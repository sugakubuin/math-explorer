import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MessageAuthenticationCodeDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章では、メッセージの内容を秘密にする、機密性を扱いました。しかし、通信にはもう 1 つ、同じくらい重要な要求があります。受け取ったメッセージが、確かに送信者本人が送ったもので、途中で書き換えられていないことを、確かめられることです。これを、メッセージの認証（authentication）、あるいは完全性（integrity）といいます。</p>

            <p className="leading-relaxed">機密性と完全性は、別の性質です。前の章の最後で見たように、CTR モードで暗号化したメッセージは、盗み見られることはありませんが、暗号文の一部を書き換えると、復号結果が予測できる形で変わります。送金の指示のようなメッセージでは、読まれることよりも、金額を書き換えられることのほうが、深刻な被害になりえます。</p>

            <p className="leading-relaxed">この節では、完全性を保証する道具である、メッセージ認証符号（message authentication code、MAC）を定義し、その安全性を、偽造実験で定式化します。さらに、攻撃者の計算能力に制限を置かなくても安全な、情報理論的な MAC を、具体的に構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">MAC と偽造不可能性</h2>

            <p className="leading-relaxed">MAC は、2 人が共有する鍵 <InlineMath math="k" /> を使って、メッセージ <InlineMath math="m" /> に、短い認証用の値（タグ）<InlineMath math="t" /> を付ける仕組みです。受け取った側は、<InlineMath math="(m, t)" /> が、同じ鍵から作られたものかを検証します。鍵を知らない攻撃者には、有効なタグが作れない、というのが狙いです。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (メッセージ認証符号)">
                <p><b>メッセージ認証符号（message authentication code、MAC）</b>は、次の 3 つの PPT のアルゴリズムの組 <InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Mac}, \mathrm{Vrfy})" /> である。</p>
                <p>(1) 鍵生成 <InlineMath math="\mathrm{Gen}(1^n)" />：鍵 <InlineMath math="k" /> を出力する。</p>
                <p>(2) タグ生成 <InlineMath math="\mathrm{Mac}" />：鍵 <InlineMath math="k" /> とメッセージ <InlineMath math="m" /> から、<b>タグ（tag）</b> <InlineMath math="t = \mathrm{Mac}_k(m)" /> を出力する。</p>
                <p>(3) 検証 <InlineMath math="\mathrm{Vrfy}" />：鍵 <InlineMath math="k" />、メッセージ <InlineMath math="m" />、タグ <InlineMath math="t" /> から、受理（1）か棄却（0）を出力する決定的アルゴリズム。</p>
                <p><b>正確性</b>として、すべての鍵 <InlineMath math="k" /> とメッセージ <InlineMath math="m" /> について、<InlineMath math="\mathrm{Vrfy}_k(m, \mathrm{Mac}_k(m)) = 1" /> が成り立つことを要求する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (鍵との XOR をタグにする MAC)">
                <p><InlineMath math="n" /> ビットのメッセージに対して、<InlineMath math="\mathrm{Mac}_k(m) = m \oplus k" />、検証は <InlineMath math="t = m \oplus k" /> かどうかの確認とする。<InlineMath math="n = 8" />、鍵 <InlineMath math="k = 10110010" />、メッセージ <InlineMath math="m = 01101001" /> のとき、タグは <InlineMath math="t = 11011011" /> である。受け取った側は、<InlineMath math="m \oplus k = 11011011 = t" /> を確かめて、受理する。これは、正確性を満たす MAC であるが、次に見るように、安全ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">では、MAC が「安全」であるとは、何を意味するのでしょうか。攻撃者が、鍵を知らないまま、有効な組 <InlineMath math="(m, t)" /> を作れないことです。ただし、攻撃者は、事前に、好きなメッセージのタグを、鍵の持ち主に作ってもらえる（選択メッセージ攻撃）とします。そのうえで、まだタグを作ってもらっていない新しいメッセージの、有効なタグを出力できれば、攻撃者の勝ちです。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (選択メッセージ攻撃に対する偽造不可能性)">
                <p>MAC <InlineMath math="\Pi" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対する偽造実験 <InlineMath math="\mathrm{Mac\text{-}forge}_{\mathcal{A}, \Pi}(n)" /> を、次で定める。</p>
                <p>(1) 鍵 <InlineMath math="k \leftarrow \mathrm{Gen}(1^n)" /> を選ぶ。</p>
                <p>(2) <InlineMath math="\mathcal{A}" /> は、オラクル <InlineMath math="\mathrm{Mac}_k(\cdot)" /> を何度でも呼べる状態で、組 <InlineMath math="(m, t)" /> を出力する。オラクルに問い合わせたメッセージの集合を <InlineMath math="\mathcal{Q}" /> とする。</p>
                <p>(3) <InlineMath math="\mathrm{Vrfy}_k(m, t) = 1" /> かつ <InlineMath math="m \notin \mathcal{Q}" /> のとき、実験の出力を 1 とする。</p>
                <p>すべての PPT の攻撃者 <InlineMath math="\mathcal{A}" /> について、実験の出力が 1 になる確率が無視できるとき、<InlineMath math="\Pi" /> は<b>偽造不可能（existentially unforgeable under an adaptive chosen-message attack）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (XOR のタグは偽造できる)">
                <p>Example 3.1-1 の MAC に対して、攻撃者は、オラクルにメッセージ <InlineMath math="0^n" /> を問い合わせて、タグ <InlineMath math="t_0 = 0^n \oplus k = k" /> を得る。これは、鍵そのものである。次に、問い合わせていない任意のメッセージ <InlineMath math="m \ne 0^n" /> に対して、<InlineMath math="t = m \oplus t_0" /> を計算すれば、<InlineMath math="(m, t)" /> は有効な組になる。1 回の問い合わせで、偽造に成功する確率は 1 であり、この MAC は偽造不可能でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">情報理論的に安全なMAC</h2>

            <p className="leading-relaxed">暗号化と同様に、MAC にも、計算量の仮定なしで安全なものがあります。ただし、情報理論的な安全性は、やはり鍵の使い回しに限界があります。ここでは、鍵を 1 回しか使わない場合に、攻撃者の計算能力に何の制限も置かずに、偽造の確率を 1/p に抑えられる、簡単な構成を紹介します。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (1 回限りの MAC)">
                <p><InlineMath math="p" /> を素数とする。鍵を一様な <InlineMath math="k = (a, b) \in \mathbb{F}_p^2" /> とし、メッセージ <InlineMath math="m \in \mathbb{F}_p" /> に対するタグを</p>
                <BlockMath math="\mathrm{Mac}_{(a, b)}(m) = am + b" />
                <p>とする（<InlineMath math="\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}" />）。攻撃者が、1 つのメッセージ <InlineMath math="m" /> のタグ <InlineMath math="t" /> を知ったとき、計算能力に制限がなくても、<InlineMath math="m' \ne m" /> のタグ <InlineMath math="t'" /> を当てる確率は、すべての <InlineMath math="m', t'" /> について <InlineMath math="1/p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="am + b = t" /> を満たす鍵 <InlineMath math="(a, b)" /> は、<InlineMath math="a \in \mathbb{F}_p" /> を任意にとると <InlineMath math="b = t - am" /> で決まるので、ちょうど <InlineMath math="p" /> 個ある。鍵は一様なので、攻撃者が <InlineMath math="(m, t)" /> を知った後でも、この <InlineMath math="p" /> 個の鍵は、どれも同じ確率 <InlineMath math="1/p" /> で、真の鍵の候補として残る。</p>
                <p className="mt-2">候補 <InlineMath math="(a, t - am)" /> に対する <InlineMath math="m'" /> のタグは、<InlineMath math="am' + t - am = a(m' - m) + t" /> である。<InlineMath math="m' \ne m" /> なので、<InlineMath math="m' - m" /> は <InlineMath math="\mathbb{F}_p" /> で逆元をもち、<InlineMath math="a" /> が <InlineMath math="\mathbb{F}_p" /> の元をすべて動くとき、<InlineMath math="a(m' - m) + t" /> も <InlineMath math="\mathbb{F}_p" /> のすべての元を、ちょうど 1 回ずつとる。したがって、任意の <InlineMath math="t'" /> について、<InlineMath math="m'" /> のタグが <InlineMath math="t'" /> になる候補は、ちょうど 1 つで、その確率は <InlineMath math="1/p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (p = 17 の 1 回限りの MAC)">
                <p><InlineMath math="p = 17" />、鍵 <InlineMath math="(a, b) = (5, 3)" /> とする。メッセージ <InlineMath math="m = 4" /> のタグは <InlineMath math="5 \cdot 4 + 3 = 23 \equiv 6" /> で、攻撃者は <InlineMath math="(4, 6)" /> を知る。</p>
                <p className="mt-2">攻撃者が <InlineMath math="m' = 9" /> のタグを当てたい。<InlineMath math="(4, 6)" /> と整合する鍵は <InlineMath math="(a, 6 - 4a)" />（<InlineMath math="a = 0, 1, \ldots, 16" />）の 17 個で、それぞれ <InlineMath math="m' = 9" /> のタグは <InlineMath math="9a + 6 - 4a = 5a + 6 \bmod 17" /> である。<InlineMath math="a = 0, 1, 2, \ldots" /> に対して <InlineMath math="6, 11, 16, 4, 9, 14, \ldots" /> となり、17 個の値がすべて異なる。真の鍵 <InlineMath math="a = 5" /> では 14 だが、攻撃者には、17 個の値のどれが正しいか、確率 <InlineMath math="1/17" /> でしか分からない。</p>
            </ContentBox>

            <p className="leading-relaxed">この MAC の限界は、鍵 <InlineMath math="(a, b)" /> を、1 つのメッセージにしか使えないことです。2 つのメッセージ <InlineMath math="(m_1, t_1)" />、<InlineMath math="(m_2, t_2)" /> を見られると、連立方程式を解いて、<InlineMath math="(a, b)" /> が求まり、任意のメッセージのタグを作れます。この鍵の消費の問題は、完全秘匿性のときに見た、ワンタイムパッドの鍵長の限界に対応します。次の節では、擬似乱数関数を使って、短い鍵で何度も使える MAC を作ります。</p>

            <ContentBox type="remark" title="再送攻撃と、暗号化との組み合わせ">
                <p>MAC は、メッセージが改ざんされていないことを保証しますが、同じ <InlineMath math="(m, t)" /> を、攻撃者が、もう一度送りつける再送攻撃（replay attack）は、防げません。「100 円を送金する」という、正しいメッセージとタグの組を、10 回再送されたら、10 回送金が実行されてしまいます。実際には、メッセージにカウンタや時刻を含めて、同じメッセージが 2 度と有効にならないようにします。</p>
                <p className="mt-2">機密性と完全性の両方が必要な場合は、暗号化と MAC を組み合わせます。暗号文に対してタグを付ける Encrypt-then-MAC という順序が、安全な組み合わせとして知られています。第 2 章の GCM は、これを 1 つの方式にまとめたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、MAC と偽造不可能性の定義を与え、情報理論的に安全な 1 回限りの MAC を構成しました。次の節 §3.2 では、擬似乱数関数を使った MAC と、可変長のメッセージに対する、CBC-MAC の安全性を調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>MAC は、鍵生成、タグ生成、検証の三つ組で、正確性をもつ（Definition 3.1-1）。</li>
                    <li>偽造不可能性は、選択メッセージ攻撃のもとで、新しいメッセージの有効なタグを作れる確率が無視できること（Definition 3.1-2）。</li>
                    <li>鍵との XOR をタグにする MAC は、1 回の問い合わせで偽造される（Example 3.1-2）。</li>
                    <li>体上の 1 次式 <InlineMath math="am + b" /> は、1 回限りなら、偽造確率 <InlineMath math="1/p" /> の情報理論的に安全な MAC（Theorem 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
