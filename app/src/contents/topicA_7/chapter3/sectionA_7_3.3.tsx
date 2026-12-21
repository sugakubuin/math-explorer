import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HashFunctionsAndSecurityNotions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">MAC は、2 人が秘密の鍵を共有していることを前提にしていました。しかし、暗号の応用には、鍵をもたない場面でも、データの同一性を確かめたい場合が数多くあります。ダウンロードしたファイルが、配布元の公開しているものと、1 ビットも違わないことを確かめる、電子署名の対象を短くする、といった場面です。そこで使われるのが、任意の長さのデータを、固定長の短い値（ダイジェスト）に変換する、ハッシュ関数です。</p>

            <p className="leading-relaxed">ハッシュ関数に求められる性質は、「入力を少し変えると、出力は予測できないほど変わる」ことです。この要求を、攻撃の難しさとして厳密に表したのが、原像計算困難性、第二原像計算困難性、衝突困難性の 3 つの概念です。この節では、それぞれの定義と、強さの順序を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハッシュ関数</h2>

            <p className="leading-relaxed">ここでは、説明を簡単にするために、鍵をもたない、固定された関数としてハッシュ関数を扱います。厳密な定義では、鍵（ソルト）で指定される関数の族を使いますが、考え方は変わりません。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (ハッシュ関数)">
                <p><b>ハッシュ関数（hash function）</b>は、任意の長さのビット列 <InlineMath math="x \in \{0,1\}^*" /> から、固定長 <InlineMath math="n" /> ビットの値への、効率的に計算できる関数</p>
                <BlockMath math="H : \{0,1\}^* \to \{0,1\}^n" />
                <p>である。出力 <InlineMath math="H(x)" /> を、<b>ハッシュ値</b>、あるいは<b>ダイジェスト（digest）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (SHA-256 の出力)">
                <p>SHA-256 は、<InlineMath math="n = 256" /> のハッシュ関数である。3 文字 <InlineMath math="\mathrm{abc}" /> の ASCII 表現のハッシュ値は、16 進で 64 桁の</p>
                <BlockMath math="\texttt{ba7816bf 8f01cfea 414140de 5dae2223 b00361a3 96177a9c b410ff61 f20015ad}" />
                <p>である。入力が 1 文字でも 1 GB でも、出力は常に 256 ビットである。入力の取りうる値の数が、出力の取りうる値の数 <InlineMath math="2^{256}" /> よりずっと多いので、異なる入力が、同じハッシュ値をもつことは、避けられない。</p>
            </ContentBox>

            <p className="leading-relaxed">入力の空間が出力の空間より大きいので、衝突（異なる入力が同じ出力をもつこと）は、必ず存在します。問題は、それを見つけることが、現実的な計算量で可能かどうかです。見つけたいものによって、難しさの度合いが異なり、3 つの概念に分かれます。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (ハッシュ関数の 3 つの安全性)">
                <p>ハッシュ関数 <InlineMath math="H" /> について、次のように定める。いずれも、PPT の攻撃者の成功確率が、無視できることを要求する。</p>
                <p>(1) <b>原像計算困難性（preimage resistance）</b>：一様なランダムな <InlineMath math="x" /> から <InlineMath math="y = H(x)" /> を作り、<InlineMath math="y" /> だけを見て、<InlineMath math="H(x') = y" /> となる <InlineMath math="x'" /> を求められない。</p>
                <p>(2) <b>第二原像計算困難性（second-preimage resistance）</b>：一様なランダムな <InlineMath math="x" /> が与えられたとき、<InlineMath math="x' \ne x" /> かつ <InlineMath math="H(x') = H(x)" /> となる <InlineMath math="x'" /> を求められない。</p>
                <p>(3) <b>衝突困難性（collision resistance）</b>：<InlineMath math="x \ne x'" /> かつ <InlineMath math="H(x) = H(x')" /> となる組 <InlineMath math="(x, x')" /> を求められない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (小さなハッシュ関数での 3 つの攻撃)">
                <p>0 以上 999 以下の整数に対する <InlineMath math="H(x) = x \bmod 11" /> を考える。出力は 11 通りしかない。</p>
                <p className="mt-2">(1) 原像：<InlineMath math="y = 3" /> に対して、<InlineMath math="x' = 3" /> が原像である。</p>
                <p>(2) 第二原像：<InlineMath math="x = 25" /> のとき、<InlineMath math="H(25) = 3" /> で、<InlineMath math="x' = 36" /> は <InlineMath math="H(36) = 3" /> を満たす。<InlineMath math="x' = 14" /> も使える。</p>
                <p>(3) 衝突：<InlineMath math="(0, 11)" /> は、<InlineMath math="H(0) = H(11) = 0" /> を満たす衝突である。</p>
                <p className="mt-2">この関数は、3 つの安全性のどれも満たさない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3 つの安全性の強さの順序</h2>

            <p className="leading-relaxed">衝突を見つけるほうが、第二原像を見つけるより、攻撃者にとって自由度が高いので、簡単に見えます。実際、衝突困難性は、第二原像計算困難性より強い性質です。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (衝突困難性は第二原像計算困難性を導く)">
                <p>ハッシュ関数 <InlineMath math="H" /> が衝突困難ならば、<InlineMath math="H" /> は第二原像計算困難である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。第二原像を、確率 <InlineMath math="\varepsilon" /> で見つける攻撃者 <InlineMath math="\mathcal{A}" /> から、衝突を見つける攻撃者 <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、一様なランダムな <InlineMath math="x" /> を選び、<InlineMath math="\mathcal{A}(x)" /> を実行して <InlineMath math="x'" /> を得て、<InlineMath math="(x, x')" /> を出力する。<InlineMath math="\mathcal{A}" /> が成功すれば、<InlineMath math="x \ne x'" /> かつ <InlineMath math="H(x) = H(x')" /> なので、<InlineMath math="(x, x')" /> は衝突である。したがって、<InlineMath math="\mathcal{B}" /> の成功確率は <InlineMath math="\varepsilon" /> であり、<InlineMath math="\varepsilon" /> が無視できないなら、<InlineMath math="H" /> は衝突困難でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、第二原像計算困難性と、原像計算困難性の関係を調べます。直観的には、原像を見つけられるなら、第二原像も見つけられそうです。その入力 <InlineMath math="x" /> を実際に与えられていても、原像計算の攻撃者は、<InlineMath math="H(x)" /> だけを見て、別の原像を返すかもしれないからです。入力が出力より十分長く、1 つの出力に多数の原像が対応するときは、その見込みが保証されます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (第二原像計算困難性は原像計算困難性を導く)">
                <p><InlineMath math="H : \{0,1\}^{2n} \to \{0,1\}^n" /> とする。<InlineMath math="H" /> が第二原像計算困難ならば、<InlineMath math="H" /> は原像計算困難である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。原像を確率 <InlineMath math="\varepsilon" /> で見つける攻撃者 <InlineMath math="\mathcal{A}" /> から、第二原像を見つける攻撃者 <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、入力 <InlineMath math="x" /> を受け取り、<InlineMath math="y = H(x)" /> を計算して、<InlineMath math="x' = \mathcal{A}(y)" /> を出力する。</p>
                <p className="mt-2">成功は、<InlineMath math="H(x') = y" /> かつ <InlineMath math="x' \ne x" /> のときである。<InlineMath math="x" /> は <InlineMath math="\{0,1\}^{2n}" /> の一様乱数である。原像が 1 つしかない出力値は、高々 <InlineMath math="2^n" /> 個なので、<InlineMath math="x" /> の原像の個数が 1 になる確率は、高々 <InlineMath math="2^n / 2^{2n} = 2^{-n}" /> である。</p>
                <p className="mt-2">原像の個数が 2 以上の場合を考える。<InlineMath math="y" /> を固定したとき、<InlineMath math="x" /> は <InlineMath math="y" /> の原像全体の上で一様である。<InlineMath math="\mathcal{A}" /> の出力 <InlineMath math="x'" /> は、<InlineMath math="y" /> と <InlineMath math="\mathcal{A}" /> の乱数だけで決まり、<InlineMath math="x" /> とは独立なので、<InlineMath math="x' = x" /> となる確率は、高々 <InlineMath math="1/2" /> である。したがって、<InlineMath math="\mathcal{A}" /> が成功し、かつ原像の個数が 2 以上である確率の少なくとも半分では、<InlineMath math="x' \ne x" /> となる。以上から、<InlineMath math="\mathcal{B}" /> の成功確率は</p>
                <BlockMath math="\ge \frac{\varepsilon - 2^{-n}}{2}" />
                <p>である。<InlineMath math="\varepsilon" /> が無視できなければ、これも無視できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この 2 つの定理から、衝突困難性、第二原像計算困難性、原像計算困難性の順に、要求が弱くなることが分かります。逆向きは、一般には成り立ちません。次の例は、衝突困難性だけが破れた関数を作ります。</p>

            <ContentBox type="example" title="Example 3.3-3 (衝突困難でない原像計算困難な関数)">
                <p><InlineMath math="G : \{0,1\}^* \to \{0,1\}^n" /> を、3 つの安全性をすべて満たすハッシュ関数とする。そのうえで、入力の最後の 1 ビットを無視する関数</p>
                <BlockMath math="H(x_1 x_2 \cdots x_\ell) = G(x_1 x_2 \cdots x_{\ell - 1})" />
                <p>を定める（<InlineMath math="\ell \ge 1" />）。</p>
                <p className="mt-2">この <InlineMath math="H" /> は、衝突困難でない。<InlineMath math="x = 0" /> と <InlineMath math="x' = 1" /> は、どちらも <InlineMath math="G" /> に空列を与えるので、<InlineMath math="H(0) = H(1)" /> となる。同様に、任意の <InlineMath math="u" /> について、<InlineMath math="H(u0) = H(u1)" /> である。第二原像も、最後の 1 ビットを反転するだけで見つかる。</p>
                <p className="mt-2">一方、原像計算については、<InlineMath math="H" /> の原像を見つければ、<InlineMath math="G" /> の原像が得られる（最後に 1 ビットを付け加えるだけ）。<InlineMath math="G" /> が原像計算困難なので、<InlineMath math="H" /> も原像計算困難である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="実際の用途と、3 つの安全性の使い分け">
                <p>パスワードの保存や、ファイルの照合のように、攻撃者が <InlineMath math="H(x)" /> だけを知る場面では、原像計算困難性が必要です。ある文書 <InlineMath math="x" /> の署名を、別の文書 <InlineMath math="x'" /> に流用されたくない場面（署名者は先に <InlineMath math="x" /> を決める）では、第二原像計算困難性が必要です。署名者が、文書を自由に選べるときには、悪意ある署名者が、同じ署名の付く 2 つの文書を用意できるので、衝突困難性が要ります。</p>
                <p className="mt-2">なお、Definition 3.3-2 の厳密な形は、「鍵つきの関数族」です。鍵をもたない固定の関数について、「衝突を見つけるアルゴリズムは、存在するが、誰も知らない」ことは、数学的に表現できないので、実際の議論では、鍵（ソルト）を導入して、安全性を、確率の言葉で表します。ここでは、説明の簡単さを優先しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハッシュ関数と、3 つの安全性を導入し、衝突困難性が最も強いことを示しました。次の節では、衝突を見つけるのに必要な計算量の、一般的な下限と上限を与える、誕生日攻撃を調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハッシュ関数は、任意長の入力を固定長 <InlineMath math="n" /> ビットに写す関数である（Definition 3.3-1）。</li>
                    <li>原像、第二原像、衝突のそれぞれの計算困難性が、安全性の 3 つの概念である（Definition 3.3-2）。</li>
                    <li>衝突困難性は第二原像計算困難性を導き（Theorem 3.3-1）、入力が出力の 2 倍の長さなら、第二原像計算困難性は原像計算困難性を導く（Theorem 3.3-2）。</li>
                    <li>逆向きは成り立たない。最後の 1 ビットを無視する関数は、原像計算困難だが、衝突困難ではない（Example 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
