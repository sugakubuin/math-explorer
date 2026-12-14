import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CodesAndCryptography() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限体では四則演算が正確にでき、丸め誤差がありません。そのため、デジタルの情報を扱う道具に向いています。</p>

            <p className="leading-relaxed">この節では、通信の誤りを訂正する符号と、離散対数の難しさを使う暗号を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形符号</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (線形符号と最小距離)">
                <p><InlineMath math="\mathbb{F}_q^n" /> の <InlineMath math="k" /> 次元部分空間 <InlineMath math="C" /> を <InlineMath math="[n, k]" /> <b>線形符号（linear code）</b>という。2 つのベクトルの異なる成分の個数を<b>ハミング距離（Hamming distance）</b>、<InlineMath math="C" /> の相異なる 2 元の距離の最小値 <InlineMath math="d" /> を<b>最小距離（minimum distance）</b>といい、<InlineMath math="C" /> を <InlineMath math="[n, k, d]" /> 符号という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (反復符号と偶重み符号)">
                <p>(1) <InlineMath math="\lbrace (a, a, a) \mid a \in \mathbb{F}_2 \rbrace" /> は <InlineMath math="[3, 1, 3]" /> 符号で、1 個の誤りを多数決で直せる。</p>
                <p className="mt-2">(2) 成分の和が <InlineMath math="0" /> のベクトルの全体は <InlineMath math="[n, n-1, 2]" /> 符号で、1 個の誤りを検出できる。</p>
            </ContentBox>

            <p className="leading-relaxed">情報を長さ <InlineMath math="n" /> の列に変換して送るとき、異なる列がどれだけ離れているかが大切です。この最小距離は、訂正できる誤りの個数を決めます。一方で、距離を大きくすると送れる情報は減ります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (誤り訂正能力とシングルトン限界)">
                <p><InlineMath math="C" /> を <InlineMath math="[n, k, d]" /> 符号とする。</p>
                <p className="mt-2">(1) <InlineMath math="2 t < d" /> なら、<InlineMath math="t" /> 個以下の誤りは一意に訂正できる。</p>
                <p className="mt-2">(2) 次の不等式が成り立つ。</p>
                <BlockMath math="d \leq n - k + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 受け取った語 <InlineMath math="y" /> から距離 <InlineMath math="t" /> 以内の符号語が 2 つ <InlineMath math="c, c'" /> あると、三角不等式により <InlineMath math="c" /> と <InlineMath math="c'" /> の距離は <InlineMath math="2 t < d" /> 以下で、<InlineMath math="c = c'" /> である。</p>
                <p className="mt-2">(2) 最初の <InlineMath math="d - 1" /> 個の座標を削る写像は、<InlineMath math="C" /> 上で単射である。異なる符号語は少なくとも <InlineMath math="d" /> 個の座標で異なるからである。よって <InlineMath math="k \leq n - d + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 つの量の兼ね合いには限界がありました。その限界を達成する符号が、有限体上の多項式の値を並べることで作れます。低次の多項式は根が少ない、という事実が使われます。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (リード・ソロモン符号)">
                <p><InlineMath math="a_1, \ldots, a_n \in \mathbb{F}_q" /> を相異なる元とし、<InlineMath math="1 \leq k \leq n" /> とする。次の符号を<b>リード・ソロモン符号（Reed–Solomon code）</b>という。</p>
                <BlockMath math="C = \lbrace (f(a_1), \ldots, f(a_n)) \mid \deg f < k \rbrace" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (5 元体上の符号)">
                <p><InlineMath math="\mathbb{F}_5" /> で <InlineMath math="a = (1, 2, 3, 4)" />、<InlineMath math="k = 2" /> とする。<InlineMath math="f = x + 1" /> は <InlineMath math="(2, 3, 4, 0)" /> になる。2 次元の <InlineMath math="[4, 2, 3]" /> 符号で、1 個の誤りを訂正できる。</p>
            </ContentBox>

            <p className="leading-relaxed">等号を達成するということは、次元と最小距離の兼ね合いがこれ以上よくできないということです。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (リード・ソロモン符号の最適性)">
                <p>上の符号は <InlineMath math="[n, k, n - k + 1]" /> 符号である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0" /> でない <InlineMath math="f" />（<InlineMath math="\deg f < k" />）の根は高々 <InlineMath math="k - 1" /> 個なので、値の列の <InlineMath math="0" /> でない成分は <InlineMath math="n - k + 1" /> 個以上ある。特に <InlineMath math="f \mapsto (f(a_i))" /> は単射で次元は <InlineMath math="k" /> である。Theorem 5.4-1 の上界と合わせて、最小距離は <InlineMath math="n - k + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回符号</h2>

            <p className="leading-relaxed">符号に代数的な構造を入れると、扱いやすくなります。<InlineMath math="n" /> は <InlineMath math="q" /> と互いに素とします。巡回シフトで閉じた線形符号は、環 <InlineMath math="\mathbb{F}_q[x]/(x^n - 1)" /> のイデアルとして扱えます。</p>

            <ContentBox type="definition" title="Definition 5.4-3 (巡回符号)">
                <p><InlineMath math="(c_0, \ldots, c_{n-1}) \in C" /> なら <InlineMath math="(c_{n-1}, c_0, \ldots, c_{n-2}) \in C" /> となる線形符号を<b>巡回符号（cyclic code）</b>という。<InlineMath math="c" /> を <InlineMath math="c_0 + c_1 x + \cdots + c_{n-1} x^{n-1}" /> とみなすと <InlineMath math="C" /> はイデアルで、<InlineMath math="x^n - 1" /> の約数 <InlineMath math="g" /> により <InlineMath math="C = (g)" /> と書ける。<InlineMath math="g" /> を<b>生成多項式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (ハミング符号)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 7" />、<InlineMath math="g = x^3 + x + 1" /> とする。<InlineMath math="C" /> は <InlineMath math="[7, 4]" /> 符号である。<InlineMath math="g" /> の根は <InlineMath math="\mathbb{F}_8" /> の原始元 <InlineMath math="\alpha" /> なので、<InlineMath math="c \in C" /> は <InlineMath math="c(\alpha) = 0" /> と同値である。これがハミング符号で、最小距離は <InlineMath math="3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">巡回符号は生成多項式で決まるので、その根を指定して符号を設計できます。根が連続して並んでいれば、最小距離の下界が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (BCH限界)">
                <p><InlineMath math="\beta" /> を 1 の原始 <InlineMath math="n" /> 乗根とし、巡回符号 <InlineMath math="C" /> の生成多項式が <InlineMath math="\beta, \beta^2, \ldots, \beta^{\delta - 1}" /> を根にもつとする。このとき、<InlineMath math="C" /> の最小距離は <InlineMath math="\delta" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0" /> でない <InlineMath math="c \in C" /> の非零成分が <InlineMath math="w < \delta" /> 個で、位置を <InlineMath math="i_1, \ldots, i_w" /> とする。<InlineMath math="\gamma_s = \beta^{i_s}" /> とおくと <InlineMath math="\gamma_s" /> は相異なる。<InlineMath math="c(\beta^j) = 0" />（<InlineMath math="1 \leq j \leq w" />）は次の式になる。</p>
                <BlockMath math="\sum_{s=1}^{w} c_{i_s} \gamma_s^{j} = 0" />
                <p className="mt-2">ここで <InlineMath math="\displaystyle h(x) = x \prod_{s \neq 1} (x - \gamma_s) = \sum_{j=1}^{w} h_j x^j" /> とおく。上の式に <InlineMath math="h_j" /> を掛けて <InlineMath math="j" /> について加えると <InlineMath math="c_{i_1} h(\gamma_1) = 0" /> になる。<InlineMath math="h(\gamma_1) \neq 0" /> なので <InlineMath math="c_{i_1} = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この限界を使うと、訂正したい誤りの個数を先に決めて、符号を作れます。こうして作る符号は、BCH符号とよばれます。</p>

            <ContentBox type="example" title="Example 5.4-4 (2 個の誤りを直す符号)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="\mathbb{F}_{16}" /> の原始元とし、<InlineMath math="g" /> を <InlineMath math="\alpha" /> と <InlineMath math="\alpha^3" /> の最小多項式の積とする。<InlineMath math="g" /> の根には <InlineMath math="\alpha, \alpha^2, \alpha^3, \alpha^4" /> が含まれるので最小距離は <InlineMath math="5" /> 以上である。<InlineMath math="\deg g = 8" /> なので <InlineMath math="[15, 7]" /> 符号で、2 個の誤りを訂正できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散対数に基づく暗号</h2>

            <p className="leading-relaxed">次は暗号です。有限体の乗法群では、冪の計算は速くできますが、冪から指数を求める逆の計算は難しいと考えられています。</p>

            <ContentBox type="definition" title="Definition 5.4-4 (離散対数問題)">
                <p><InlineMath math="g \in \mathbb{F}_q^\times" /> と <InlineMath math="h = g^a" /> が与えられたとき、指数 <InlineMath math="a" /> を求める問題を<b>離散対数問題（discrete logarithm problem）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-5 (鍵共有)">
                <p>公開値を <InlineMath math="p = 23" />、<InlineMath math="g = 5" /> とする。A は秘密の <InlineMath math="a = 6" /> から <InlineMath math="5^6 = 8" /> を、B は <InlineMath math="b = 15" /> から <InlineMath math="5^{15} = 19" /> を送る（法 <InlineMath math="23" />）。A は <InlineMath math="19^6 = 2" />、B は <InlineMath math="8^{15} = 2" /> を計算し、共通の値 <InlineMath math="2" /> を得る。これがディフィー・ヘルマンの鍵共有である。</p>
            </ContentBox>

            <p className="leading-relaxed">この非対称性を使うと、公開の場で鍵を共有したり、暗号化したりできます。同じ仕組みによる暗号化の方式を見ます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (エルガマル暗号の正しさ)">
                <p>秘密鍵を <InlineMath math="a" />、公開鍵を <InlineMath math="h = g^a" /> とする。平文 <InlineMath math="m \in \mathbb{F}_q^\times" /> と乱数 <InlineMath math="r" /> に対する暗号文を <InlineMath math="(c_1, c_2) = (g^r, m h^r)" /> とすると、次が成り立つ。</p>
                <BlockMath math="c_2 \cdot (c_1^{a})^{-1} = m" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_1^a = g^{r a} = h^r" /> なので、<InlineMath math="c_2 (c_1^a)^{-1} = m h^r h^{-r} = m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">方式が正しく復号できることは証明できますが、安全性は、問題の難しさという仮定に支えられています。使う群を取り替える発展を紹介します。</p>

            <ContentBox type="remark" title="楕円曲線暗号">
                <p>離散対数問題は、有限巡回群であればどこでも考えられます。有限体上の楕円曲線の点の群を使うと、より短い鍵で同じ程度の安全性が得られると考えられています。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、有限体の数え上げ、ガロア群、応用を扱いました。次の章では、有限体とは対照的な、大小関係をもつ体を調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小距離 <InlineMath math="d" /> の符号は <InlineMath math="2t < d" /> となる <InlineMath math="t" /> 個の誤りを訂正でき、<InlineMath math="d \leq n - k + 1" /> である。</li>
                    <li>リード・ソロモン符号はシングルトン限界を達成する。</li>
                    <li>巡回符号の最小距離は、生成多項式の根の並びから下から評価できる。</li>
                    <li>有限体の離散対数問題は、鍵共有や暗号化に使われる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
