import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function RegularLocalRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数多様体の非特異な点では、接空間の次元が、多様体の次元に一致します。接空間の次元は、極大イデアルの生成元の最小個数です。</p>

            <p className="leading-relaxed">この条件を代数で表したものが正則局所環です。以下、<InlineMath math="(A, \mathfrak{m}, k)" /> はネーター局所環です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則局所環</h2>

            <ContentBox type="definition" title="Definition 8.4-1 (正則局所環)">
                <p><InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = \dim A" /> が成り立つとき、<InlineMath math="A" /> を<b>正則局所環</b>という。このとき <InlineMath math="\mathfrak{m}" /> を生成する <InlineMath math="\dim A" /> 個の元を<b>正則パラメータ系</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (正則な環と正則でない環)">
                <p>(1) 体と DVR は、それぞれ <InlineMath math="0" /> 次元と <InlineMath math="1" /> 次元の正則局所環である。</p>
                <p className="mt-2">(2) <InlineMath math="k[x_1, \ldots, x_d]_{(x_1, \ldots, x_d)}" /> と <InlineMath math="k[[x_1, \ldots, x_d]]" /> は <InlineMath math="d" /> 次元の正則局所環である。</p>
                <p className="mt-2">(3) <InlineMath math="(k[x, y]/(y^2 - x^3))_{(x, y)}" /> は <InlineMath math="1" /> 次元だが <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = 2" /> で、正則でない。</p>
            </ContentBox>

            <p className="leading-relaxed">正則局所環は、とてもよい性質をもちます。まず整域です。そのために、次元に関する帰納法で使う元を選ぶ補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (2乗と素イデアルを避ける元)">
                <p><InlineMath math="\mathfrak{m} \neq 0" /> とし、<InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> を <InlineMath math="\mathfrak{m}" /> と異なる素イデアルとする。このとき <InlineMath math="x \in \mathfrak{m}" /> で、<InlineMath math="\mathfrak{m}^2" /> にも、どの <InlineMath math="\mathfrak{p}_i" /> にも入らないものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>他に含まれる <InlineMath math="\mathfrak{p}_i" /> を除き、互いに包含関係がないとしてよい。中山の補題により <InlineMath math="y \in \mathfrak{m} \setminus \mathfrak{m}^2" /> がある。<InlineMath math="y" /> を含むものを <InlineMath math="\mathfrak{p}_i" />、含まないものを <InlineMath math="\mathfrak{p}_j'" /> とする。各 <InlineMath math="\mathfrak{p}_i" /> は <InlineMath math="\mathfrak{m}^2" /> も <InlineMath math="\mathfrak{p}_j'" /> も含まないので、素イデアル回避により、<InlineMath math="\displaystyle z \in \mathfrak{m}^2 \cap \bigcap \mathfrak{p}_j'" /> で、どの <InlineMath math="\mathfrak{p}_i" /> にも入らないものがある。<InlineMath math="x = y + z" /> が条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題の元で割ると、次元が <InlineMath math="1" /> 下がります。正則性が保たれるので、帰納法が使えます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (正則局所環は整域)">
                <p>正則局所環は整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \dim A = 0" /> なら <InlineMath math="\mathfrak{m} = \mathfrak{m}^2" /> より <InlineMath math="\mathfrak{m} = 0" /> である。<InlineMath math="d \geq 1" /> とし、Lemma 8.4-1 を極小素イデアルに使って <InlineMath math="x" /> をとる。<InlineMath math="A/(x)" /> は、次元が <InlineMath math="d - 1" />（Corollary 8.2-2）で、極大イデアルが <InlineMath math="d - 1" /> 個で生成されるので正則で、帰納法により整域である。よって <InlineMath math="(x)" /> は素イデアルである。<InlineMath math="x" /> は極小素イデアルに入らないので、<InlineMath math="(x)" /> に真に含まれる極小素イデアル <InlineMath math="\mathfrak{p}" /> がある。<InlineMath math="y \in \mathfrak{p}" /> は <InlineMath math="y = a x" /> と書け、<InlineMath math="x \notin \mathfrak{p}" /> なので <InlineMath math="a \in \mathfrak{p}" /> である。よって <InlineMath math="\mathfrak{p} = x \mathfrak{p}" /> で、中山の補題により <InlineMath math="\mathfrak{p} = 0" /> である。正則パラメータ系が正則列であることは、整域であることと、<InlineMath math="A/(x_1)" /> が再び正則であることから、帰納的にわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整域なので、<InlineMath math="x \in \mathfrak{m} \setminus \mathfrak{m}^2" /> は零因子でなく、<InlineMath math="A/(x)" /> は再び正則局所環になります。この性質で、次元に関する帰納法が使えます。</p>

            <p className="leading-relaxed">次に、正則性を加群の言葉で捉えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影次元</h2>

            <p className="leading-relaxed">加群を自由加群で近似していくと、何段で終わるかが複雑さの目安になります。正則性は、この自由分解の長さで特徴づけられます。</p>

            <ContentBox type="definition" title="Definition 8.4-2 (射影次元)">
                <p>有限生成加群 <InlineMath math="M" /> に、有限生成射影加群の完全列 <InlineMath math="0 \to P_n \to \cdots \to P_0 \to M \to 0" /> があるとき、<InlineMath math="\mathrm{pd} \, M \leq n" /> と書く。局所環では射影加群は自由なので（Theorem 6.3-2）、これは長さ <InlineMath math="n" /> の有限自由分解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (単項イデアルの剰余)">
                <p><InlineMath math="x" /> が零因子でなければ <InlineMath math="0 \to A \to A \to A/(x) \to 0" /> は完全で、<InlineMath math="\mathrm{pd} \, A/(x) \leq 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">分解の作り方はいろいろありますが、長さの最小値は分解の選び方によりません。そのことを保証する補題です。</p>

            <ContentBox type="lemma" title="Lemma 8.4-2 (シャヌエルと射影次元)">
                <p>(1) <InlineMath math="\mathrm{pd} (M \oplus N) \leq n" /> ならば、<InlineMath math="\mathrm{pd} \, M \leq n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{pd} \, M \leq n + 1" /> ならば、射影加群からの任意の全射 <InlineMath math="Q \to M" /> の核 <InlineMath math="L" /> は <InlineMath math="\mathrm{pd} \, L \leq n" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つの全射 <InlineMath math="P \to M" />、<InlineMath math="Q \to M" /> の核を <InlineMath math="K" />、<InlineMath math="L" /> とすると、ファイバー積から <InlineMath math="K \oplus Q \cong L \oplus P" /> を得る（シャヌエルの補題）。</p>
                <p className="mt-2"><InlineMath math="n = 0" /> では、(1) は直和因子の射影性、(2) はこの同型から従う。<InlineMath math="n \geq 1" /> では、(1) は <InlineMath math="M" />、<InlineMath math="N" /> への全射の核の直和に (2) の <InlineMath math="n - 1" /> の場合を使い、次に (1) の <InlineMath math="n - 1" /> の場合を使う。(2) は <InlineMath math="K \oplus Q \cong L \oplus P" /> に (1) の <InlineMath math="n" /> の場合を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正則局所環では、どの有限生成加群も有限の自由分解をもちます。次元を超える段は必要ありません。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (有限自由分解)">
                <p><InlineMath math="A" /> が正則局所環ならば、任意の有限生成 <InlineMath math="A" /> 加群 <InlineMath math="M" /> は <InlineMath math="\mathrm{pd} \, M < \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim A" /> の帰納法を使う。体なら明らかである。<InlineMath math="x \in \mathfrak{m} \setminus \mathfrak{m}^2" /> をとる。自由加群からの全射の核 <InlineMath math="K" /> では <InlineMath math="x" /> は零因子でなく、<InlineMath math="K/xK" /> は帰納法により <InlineMath math="A/(x)" /> 上の有限自由分解をもつ。</p>
                <p className="mt-2">そこで、<InlineMath math="x" /> が <InlineMath math="A" /> と <InlineMath math="K" /> の零因子でなく、<InlineMath math="K/xK" /> が長さ <InlineMath math="L" /> の分解をもてば、<InlineMath math="\mathrm{pd}_A K \leq L" /> であることを <InlineMath math="L" /> の帰納法で示す。<InlineMath math="K/xK" /> への自由加群の全射を <InlineMath math="A^r \to K" /> に持ち上げると、中山の補題により全射である。核 <InlineMath math="N" /> について、<InlineMath math="x" /> が <InlineMath math="K" /> の零因子でないので <InlineMath math="0 \to N/xN \to (A/x)^r \to K/xK \to 0" /> は完全である。<InlineMath math="L = 0" /> なら <InlineMath math="N/xN = 0" /> で <InlineMath math="N = 0" /> である。<InlineMath math="L > 0" /> なら帰納法により <InlineMath math="\mathrm{pd} \, N \leq L - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">驚くべきことに、逆も成り立ちます。剰余体という 1 つの加群の射影次元が有限なら、環は正則です。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (セールの定理)">
                <p><InlineMath math="\mathrm{pd}_A k < \infty" /> ならば、<InlineMath math="A" /> は正則局所環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e = \dim_k \mathfrak{m}/\mathfrak{m}^2" /> の帰納法を使う。<InlineMath math="e = 0" /> なら体である。</p>
                <p className="mt-2"><InlineMath math="\mathfrak{m} = \mathrm{Ann}(z)" />（<InlineMath math="z \neq 0" />）の場合、極小な分解の最後の syzygy は自由で <InlineMath math="\mathfrak{m} F" /> に含まれ、<InlineMath math="z" /> で消えるので <InlineMath math="0" /> である。これを繰り返すと <InlineMath math="k" /> は自由で、<InlineMath math="A = k" /> である。</p>
                <p className="mt-2">そうでなければ、Lemma 8.4-1 を <InlineMath math="\mathrm{Ass}(A)" /> に使うと、零因子でない <InlineMath math="x \in \mathfrak{m} \setminus \mathfrak{m}^2" /> がある。<InlineMath math="\mathrm{pd}_A \mathfrak{m}" /> は有限で、<InlineMath math="x" /> は <InlineMath math="\mathfrak{m}" /> と <InlineMath math="A" /> の零因子でないので、分解を <InlineMath math="x" /> で割ると <InlineMath math="\mathrm{pd}_{A/x} \mathfrak{m}/x\mathfrak{m} < \infty" /> である。<InlineMath math="x, y_2, \ldots, y_e" /> を最小生成系とすると、次の直和分解がある。</p>
                <BlockMath math="\mathfrak{m}/x\mathfrak{m} \cong k \oplus \mathfrak{m}/x A" />
                <p className="mt-2">Lemma 8.4-2 (1) により <InlineMath math="\mathrm{pd}_{A/x} k < \infty" /> なので、<InlineMath math="A/(x)" /> は帰納法により正則で、<InlineMath math="\dim A = \dim A/(x) + 1 = e" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この 2 つの定理から、正則性は局所化で保たれます。定義だけを見ると非自明なこの事実が、加群の言葉を使うと簡単に示せます。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (正則局所環の局所化)">
                <p>正則局所環の素イデアル <InlineMath math="\mathfrak{q}" /> での局所化 <InlineMath math="A_{\mathfrak{q}}" /> は正則局所環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A/\mathfrak{q}" /> の有限自由分解を局所化すると、<InlineMath math="A_{\mathfrak{q}}" /> の剰余体の有限自由分解になる。Theorem 8.4-3 により正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意分解性</h2>

            <p className="leading-relaxed">最後に、正則局所環が一意分解整域であることを示します。自由分解の理論の、もう 1 つの重要な応用です。そのために 2 つの補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 8.4-3 (局所自由性と射影性)">
                <p>ネーター環上の有限生成加群 <InlineMath math="P" /> が、すべての極大イデアルで局所的に自由ならば、<InlineMath math="P" /> は射影加群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限表示 <InlineMath math="A^r \to A^s \to P \to 0" /> により <InlineMath math="0 \to \mathrm{Hom}(P, N) \to N^s \to N^r" /> が完全なので、<InlineMath math="\mathrm{Hom}(P, -)" /> は局所化と交換する。自由加群の全射 <InlineMath math="F \to P" /> に対する <InlineMath math="\mathrm{Hom}(P, F) \to \mathrm{Hom}(P, P)" /> の余核は局所的に <InlineMath math="0" /> なので、<InlineMath math="0" /> である。よって全射は分裂する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つは、自由加群を加えると自由になる階数 <InlineMath math="1" /> の加群についての補題です。そのような加群は、もともと自由です。</p>

            <ContentBox type="lemma" title="Lemma 8.4-4 (安定自由な階数1の加群)">
                <p><InlineMath math="A" /> を整域、<InlineMath math="I \neq 0" /> をイデアルとする。<InlineMath math="I \oplus A^m \cong A^{m+1}" /> ならば、<InlineMath math="I \cong A" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分裂する完全列 <InlineMath math="0 \to A^m \to A^{m+1} \to I \to 0" /> があり、第 1 の写像を行列 <InlineMath math="C" /> とする。<InlineMath math="v \mapsto \det (v \mid C)" /> は <InlineMath math="C" /> の像を消すので、<InlineMath math="\delta : I \to A" /> を定める。<InlineMath math="C" /> は分裂するので、各極大イデアルを法として階数が <InlineMath math="m" /> で、<InlineMath math="m" /> 次小行列式は単位イデアルを生成する。よって <InlineMath math="\delta" /> は全射で、<InlineMath math="I \cong A \oplus \ker \delta" /> である。商体で階数を比べると <InlineMath math="\ker \delta" /> はねじれで、<InlineMath math="I" /> の部分なので <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一意分解性は、高さ <InlineMath math="1" /> の素イデアルがすべて単項かどうかで判定できます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (高さ1の判定法)">
                <p>ネーター整域で、高さ <InlineMath math="1" /> の素イデアルがすべて単項ならば、一意分解整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>昇鎖条件により、<InlineMath math="0" /> でない非単元は既約元の積に分解する。既約元 <InlineMath math="f" /> を含む極小素イデアル <InlineMath math="\mathfrak{p}" /> は、Theorem 8.2-1 により高さ <InlineMath math="1" /> で <InlineMath math="\mathfrak{p} = (p)" /> である。<InlineMath math="f = p u" /> で <InlineMath math="f" /> が既約なので <InlineMath math="u" /> は単元で、<InlineMath math="f" /> は素元である。素元への分解は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の準備で、アウスランダー＝ブクスバウムの定理が証明できます。長い間の未解決問題が、加群の分解の理論で解決されました。</p>

            <ContentBox type="theorem" title="Theorem 8.4-4 (アウスランダー＝ブクスバウム)">
                <p>正則局所環は一意分解整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim A" /> の帰納法を使う。<InlineMath math="0" /> 次元は体である。<InlineMath math="x \in \mathfrak{m} \setminus \mathfrak{m}^2" /> は素元である。<InlineMath math="A_x = A[1/x]" /> の高さ <InlineMath math="1" /> の素イデアル <InlineMath math="P = Q A_x" /> をとる。<InlineMath math="A_x" /> の素イデアルでの局所化は <InlineMath math="A_{\mathfrak{q}}" />（<InlineMath math="\mathfrak{q} \neq \mathfrak{m}" />）で、次元が小さい正則局所環なので、帰納法により一意分解整域である。よって <InlineMath math="P" /> は局所的に単項で、Lemma 8.4-3 により射影的である。</p>
                <p className="mt-2"><InlineMath math="Q" /> の有限自由分解を局所化すると、<InlineMath math="P" /> の有限自由分解になり、射影的な <InlineMath math="P" /> は分解を順に分裂させて <InlineMath math="P \oplus A_x^a \cong A_x^b" /> となる。階数を比べると <InlineMath math="b = a + 1" /> なので、Lemma 8.4-4 により <InlineMath math="P" /> は単項である。</p>
                <p className="mt-2">最後に、<InlineMath math="A" /> の高さ <InlineMath math="1" /> の素イデアル <InlineMath math="P" /> が単項であることを示せばよい（Proposition 8.4-1）。<InlineMath math="x \in P" /> なら <InlineMath math="P = (x)" /> である。<InlineMath math="x \notin P" /> なら、<InlineMath math="PA_x" /> の生成元を <InlineMath math="x" /> の冪で割り、<InlineMath math="x" /> で割れない <InlineMath math="f \in P" /> で <InlineMath math="PA_x = f A_x" /> とできる（Theorem 7.4-2）。<InlineMath math="g \in P" /> は <InlineMath math="x^n g = f h" /> と書け、<InlineMath math="x" /> が素元なので <InlineMath math="x^n" /> は <InlineMath math="h" /> を割り、<InlineMath math="g \in fA" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正則局所環は、幾何学の非特異な点に対応します。実際、多項式で定まる図形では、偏微分の行列の階数で正則性が判定できます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-5 (ヤコビ判定法)">
                <p><InlineMath math="f \in k[x_1, \ldots, x_n]" /> を <InlineMath math="0" /> でない多項式、<InlineMath math="a \in k^n" /> を <InlineMath math="f(a) = 0" /> となる点とする。超曲面の <InlineMath math="a" /> での局所環が正則であることは、ある <InlineMath math="i" /> で <InlineMath math="\partial f / \partial x_i (a) \neq 0" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{m}_a = (x_1 - a_1, \ldots, x_n - a_n)" /> での局所環 <InlineMath math="R" /> は <InlineMath math="n" /> 次元の正則局所環で、<InlineMath math="O = R/(f)" /> の次元は <InlineMath math="n - 1" /> である（Corollary 8.2-2）。<InlineMath math="O" /> の <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は <InlineMath math="\mathfrak{m}_a/(\mathfrak{m}_a^2 + (f))" /> で、<InlineMath math="f" /> は <InlineMath math="\mathfrak{m}_a^2" /> を法として <InlineMath math="\displaystyle \sum \partial_i f(a) (x_i - a_i)" /> である。これが <InlineMath math="0" /> でないときに限り次元が <InlineMath math="n - 1" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定法を使って、具体的な図形の点を調べます。</p>

            <ContentBox type="example" title="Example 8.4-3 (非特異点と特異点)">
                <p>標数が <InlineMath math="2" />、<InlineMath math="3" /> でないとする。<InlineMath math="x^2 + y^2 - 1" /> は、点で <InlineMath math="(2x, 2y) = (0, 0)" /> となることがないので、すべての点で正則である。<InlineMath math="y^2 - x^3" /> は原点で偏微分が両方 <InlineMath math="0" /> で、正則でない。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>非特異な円と、原点が特異点である尖点曲線</>}>
                <Fig8_4_1 />
            </Figure>

            <p className="leading-relaxed">正則性の理論は、多様体の滑らかさの代数的な定式化です。局所でない環への広げ方も補足します。</p>

            <ContentBox type="remark" title="正則環">
                <p>すべての素イデアルでの局所化が正則である環を、正則環といいます。非特異な代数多様体の座標環は正則環で、各点の局所環は一意分解整域です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、正則局所環の性質を調べました。最後の節では、正則より広いが、なお扱いやすい環を調べます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則局所環は <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = \dim A" /> を満たす局所環で、整域である。</li>
                    <li>正則であることは、剰余体の射影次元が有限であることと同値である。</li>
                    <li>正則局所環は一意分解整域である。</li>
                    <li>超曲面の非特異な点は、偏微分で判定できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
