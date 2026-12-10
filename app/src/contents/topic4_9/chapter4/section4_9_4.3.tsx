import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DegreeOfSphereMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">球面 <InlineMath math="S^n" /> の <InlineMath math="n" /> 次ホモロジー群は <InlineMath math="\mathbb{Z}" /> です（Theorem 3.5-3）。したがって、球面から球面への連続写像は、<InlineMath math="n" /> 次ホモロジー群の自己準同型、すなわち、整数倍写像を導きます。この整数を、写像度（次数）といいます。写像度は、ホモトピー不変で、合成と積をとる操作に整合します。本節では、写像度を定義して、基本的な性質と計算を示し、対蹠写像の写像度から、毛玉の定理と、ブラウワーの不動点定理を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の定義と性質</h2>

            <p className="leading-relaxed">以下では、<InlineMath math="n \ge 1" /> とします。<InlineMath math="H_n(S^n) \cong \mathbb{Z}" /> の生成元を1つ固定します。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (写像度)">
                <p>連続写像 <InlineMath math="f : S^n \to S^n" /> に対し、<InlineMath math="f_* : H_n(S^n) \to H_n(S^n)" /> は、整数 <InlineMath math="d" /> の倍写像 <InlineMath math="f_*(x) = d x" /> である。この <InlineMath math="d" /> を、<InlineMath math="f" /> の<b>写像度（degree, 次数）</b>といい、<InlineMath math="\deg f" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (写像度の例)">
                <p>恒等写像では <InlineMath math="\deg \mathrm{id} = 1" />、定値写像では <InlineMath math="\deg c = 0" /> である（<InlineMath math="c" /> は、1点を経由して、<InlineMath math="H_n(\mathrm{pt}) = 0" /> を通る）。生成元の選び方を変えると、<InlineMath math="x \mapsto -x" /> となるが、倍写像の係数 <InlineMath math="d" /> は変わらないので、<InlineMath math="\deg f" /> は、生成元の選び方によらない。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度は、次の基本的な性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (写像度の基本性質)">
                <p>連続写像 <InlineMath math="f, g : S^n \to S^n" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\deg(g \circ f) = \deg g \cdot \deg f" /></p>
                <p>(2) <InlineMath math="f \simeq g" /> ならば、<InlineMath math="\deg f = \deg g" /></p>
                <p>(3) <InlineMath math="f" /> がホモトピー同値ならば、<InlineMath math="\deg f = \pm 1" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(g \circ f)_* = g_* \circ f_*" /> による（Proposition 3.1-2）。(2) Theorem 3.2-1 による。(3) <InlineMath math="h" /> を逆写像とすると、<InlineMath math="h \circ f \simeq \mathrm{id}" /> で、(1)(2) から <InlineMath math="\deg h \cdot \deg f = 1" /> である。整数なので、<InlineMath math="\deg f = \pm 1" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、具体的な写像の写像度を計算します。そのために、写像を、懸垂に持ち上げます。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (懸垂写像)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> に対し、<InlineMath math="\Sigma f : \Sigma X \to \Sigma Y" /> を、<InlineMath math="[x, t] \mapsto [f(x), t]" /> で定め、<b>懸垂写像（suspension of a map）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (懸垂写像の例)">
                <p><InlineMath math="S^n = \Sigma S^{n-1}" /> は、<InlineMath math="x \in S^{n-1}" /> と <InlineMath math="h \in [-1, 1]" /> に対し、点 <InlineMath math="(\sqrt{1 - h^2}\, x,\ h)" /> を対応させる同一視による。このとき、<InlineMath math="f : S^{n-1} \to S^{n-1}" /> の懸垂 <InlineMath math="\Sigma f" /> は、<InlineMath math="(x, h) \mapsto (\sqrt{1-h^2}\, f(x),\ h)" /> で与えられる。</p>
            </ContentBox>

            <p className="leading-relaxed">懸垂写像は、次のように、写像度を保ちます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (懸垂と写像度)">
                <p><InlineMath math="n \ge 1" /> で、<InlineMath math="f : S^{n-1} \to S^{n-1}" /> のとき、次が成り立つ。ただし、<InlineMath math="S^0" /> の写像 <InlineMath math="f" /> については、<InlineMath math="\deg f" /> を、<InlineMath math="\tilde{H}_0(S^0) \cong \mathbb{Z}" /> への作用の倍率と定める。</p>
                <BlockMath math="\deg \Sigma f = \deg f" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = S^n \setminus \{S\}" />、<InlineMath math="B = S^n \setminus \{N\}" /> とすると、<InlineMath math="\Sigma f" /> は <InlineMath math="A, B" /> をそれぞれ <InlineMath math="A, B" /> に写す。Proposition 4.1-1 により、連結準同型 <InlineMath math="\partial : \tilde{H}_n(S^n) \to \tilde{H}_{n-1}(A \cap B)" /> は、次を満たす。</p>
                <BlockMath math="\partial \circ (\Sigma f)_* = (\Sigma f|_{A \cap B})_* \circ \partial" />
                <p><InlineMath math="A \cap B \cong S^{n-1} \times (0, 1)" /> で、<InlineMath math="\Sigma f" /> の制限は <InlineMath math="f \times \mathrm{id}" /> なので、右辺は <InlineMath math="f_*" /> と同一視できる。<InlineMath math="\partial" /> は同型（Proposition 4.1-2）なので、<InlineMath math="\deg \Sigma f = \deg f" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">懸垂を使って、反射の写像度と、円周の冪写像の写像度を求めます。座標を1つ反転する反射 <InlineMath math="r(x_1, x_2, \ldots, x_{n+1}) = (-x_1, x_2, \ldots, x_{n+1})" /> を考えます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (反射と円周の冪写像の写像度)">
                <p>(1) 反射 <InlineMath math="r : S^n \to S^n" /> の写像度は <InlineMath math="-1" /> である。</p>
                <p>(2) <InlineMath math="k \in \mathbb{Z}" /> について、<InlineMath math="p_k : S^1 \to S^1" />、<InlineMath math="z \mapsto z^k" /> の写像度は <InlineMath math="k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n = 0" /> では、<InlineMath math="r" /> は <InlineMath math="S^0 = \{p, q\}" /> の2点を入れ替え、<InlineMath math="\tilde{H}_0(S^0)" /> の生成元 <InlineMath math="[p] - [q]" /> を、その符号を変えたものにうつす。<InlineMath math="n \ge 1" /> のとき、座標 <InlineMath math="x_1" /> は、懸垂座標 <InlineMath math="x_{n+1}" /> とは別なので、<InlineMath math="r = \Sigma r'" />（<InlineMath math="r'" /> は <InlineMath math="S^{n-1}" /> の反射）である。Proposition 4.3-2 と帰納法により、<InlineMath math="\deg r = -1" />。</p>
                <p>(2) <InlineMath math="\gamma(t) = e^{2\pi i t}" /> を特異1単体とみなす。三角形の周の生成元（Example 4.2-1 (1)）は、3つの弧 <InlineMath math="\gamma_1, \gamma_2, \gamma_3" /> の和で、Proposition 3.1-4 (2)(3) より、<InlineMath math="[\gamma_1 + \gamma_2 + \gamma_3] = [\gamma]" />（道ホモトピーと結合）である。よって、<InlineMath math="[\gamma]" /> は <InlineMath math="H_1(S^1)" /> の生成元である。<InlineMath math="p_k \circ \gamma" /> は、<InlineMath math="k \ge 1" /> のとき、<InlineMath math="\gamma" /> を <InlineMath math="k" /> 回結合した道で、Proposition 3.1-4 (3) より、類は <InlineMath math="k[\gamma]" /> である。<InlineMath math="k = 0" /> は定値、<InlineMath math="k < 0" /> は逆道の結合で、Proposition 3.1-4 (4) より、同様に <InlineMath math="k[\gamma]" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">得られた写像度の値を使って、任意の次数の写像を作ります。</p>

            <ContentBox type="example" title="Example 4.3-3 (任意の写像度をもつ写像)">
                <p>Proposition 4.3-2、4.3-3 (2) より、<InlineMath math="p_k" /> を繰り返し懸垂した <InlineMath math="\Sigma^{n-1} p_k : S^n \to S^n" /> の写像度は <InlineMath math="k" /> である。したがって、任意の <InlineMath math="n \ge 1" />、任意の整数 <InlineMath math="k" /> に対し、写像度が <InlineMath math="k" /> の写像 <InlineMath math="S^n \to S^n" /> がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対蹠写像と不動点</h2>

            <p className="leading-relaxed">球面の各点を、その反対側の点にうつす写像を、対蹠写像といいます。反射を <InlineMath math="n+1" /> 個合成した写像なので、写像度が計算できます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-4 (対蹠写像の写像度)">
                <p>対蹠写像 <InlineMath math="a : S^n \to S^n" />、<InlineMath math="a(x) = -x" /> の写像度は、次のとおりである。</p>
                <BlockMath math="\deg a = (-1)^{n+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> は、各座標を反転する <InlineMath math="n+1" /> 個の反射 <InlineMath math="r_1, \ldots, r_{n+1}" /> の合成である。座標を入れ替える直交変換で共役にすれば、各 <InlineMath math="r_i" /> は <InlineMath math="r" /> と同じ写像度をもつ。<InlineMath math="r_i = \tau r \tau^{-1}" />（<InlineMath math="\tau" /> は座標の入れ替え）で、<InlineMath math="\tau" /> は同相写像なので、Proposition 4.3-1 (1)(3) より、<InlineMath math="\deg r_i = \deg \tau \cdot \deg r \cdot \deg \tau^{-1} = \deg r = -1" /> である。よって、<InlineMath math="\deg a = (-1)^{n+1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">写像度が、不動点の存在や、各点での向きの食い違いを判定します。</p>

            <ContentBox type="proposition" title="Proposition 4.3-5 (不動点と対蹠点)">
                <p>連続写像 <InlineMath math="f : S^n \to S^n" /> について、次が成り立つ。</p>
                <p>(1) すべての <InlineMath math="x" /> で <InlineMath math="f(x) \ne x" /> ならば、<InlineMath math="f \simeq a" /> で、<InlineMath math="\deg f = (-1)^{n+1}" /> である。</p>
                <p>(2) すべての <InlineMath math="x" /> で <InlineMath math="f(x) \ne -x" /> ならば、<InlineMath math="f \simeq \mathrm{id}" /> で、<InlineMath math="\deg f = 1" /> である。</p>
                <p>特に、<InlineMath math="\deg f \ne (-1)^{n+1}" /> ならば、<InlineMath math="f" /> は不動点をもち、<InlineMath math="\deg f \ne 1" /> ならば、<InlineMath math="f(x) = -x" /> となる点がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H(x, t) = \dfrac{(1-t) f(x) - t x}{\| (1-t) f(x) - t x \|}" /> とおく。分母が0になるとすると、<InlineMath math="(1-t) f(x) = t x" /> で、両辺の長さから <InlineMath math="t = 1/2" />、よって <InlineMath math="f(x) = x" /> となり、矛盾する。<InlineMath math="H" /> は <InlineMath math="f" /> と <InlineMath math="a" /> を結ぶホモトピーで、Proposition 4.3-1 (2) と Proposition 4.3-4 から写像度を得る。</p>
                <p>(2) 同様に、<InlineMath math="(1-t) f(x) + t x" /> が0にならないので、<InlineMath math="f" /> と <InlineMath math="\mathrm{id}" /> は、ホモトピックである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面上の連続なベクトル場で、各点で接ベクトルになっていて、どこでも0にならないものがあるかどうかは、次元の偶奇で決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (毛玉の定理)">
                <p><InlineMath math="S^n" /> 上の連続な接ベクトル場で、どこでも0にならないものが存在するための必要十分条件は、<InlineMath math="n" /> が奇数であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>接ベクトル場とは、連続写像 <InlineMath math="v : S^n \to \mathbb{R}^{n+1}" /> で、<InlineMath math="x \cdot v(x) = 0" /> を満たすものである。<InlineMath math="n" /> が奇数のとき、<InlineMath math="n + 1 = 2m" /> で、<InlineMath math="v(x_1, x_2, \ldots, x_{2m-1}, x_{2m}) = (-x_2, x_1, \ldots, -x_{2m}, x_{2m-1})" /> は、<InlineMath math="x \cdot v(x) = 0" /> かつ <InlineMath math="|v(x)| = 1" /> を満たす。</p>
                <p><InlineMath math="n" /> が偶数で、どこでも0でない接ベクトル場 <InlineMath math="v" /> があったとする。<InlineMath math="v" /> を単位ベクトル場にとりなおし、<InlineMath math="H(x, t) = \cos(\pi t)\, x + \sin(\pi t)\, v(x)" /> とおく。<InlineMath math="x \perp v(x)" /> なので、<InlineMath math="|H(x, t)| = 1" /> で、<InlineMath math="H" /> は <InlineMath math="\mathrm{id}" /> から <InlineMath math="a" /> へのホモトピーである。Proposition 4.3-4 より、<InlineMath math="1 = \deg \mathrm{id} = \deg a = -1" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">写像度は、不動点の存在も保証します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ブラウワーの不動点定理)">
                <p>連続写像 <InlineMath math="f : D^n \to D^n" /> は、不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不動点がないと仮定する。各 <InlineMath math="x" /> に対し、<InlineMath math="f(x)" /> から <InlineMath math="x" /> へ向かう半直線が、<InlineMath math="S^{n-1}" /> と交わる点を <InlineMath math="r(x)" /> とすると、<InlineMath math="r : D^n \to S^{n-1}" /> は連続で、<InlineMath math="x \in S^{n-1}" /> では <InlineMath math="r(x) = x" /> である。したがって、<InlineMath math="r" /> は、レトラクションで、Corollary 3.5-1 (2) に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の定理を、具体例に適用します。</p>

            <ContentBox type="example" title="Example 4.3-4 (定理の応用)">
                <p>(1) <InlineMath math="S^2" /> の連続写像で、写像度 <InlineMath math="k \ne -1" /> のものは、不動点をもつ。回転 <InlineMath math="R_\theta" /> は、写像度1で、軸の2点が不動点である。</p>
                <p>(2) 偶数次元の球面 <InlineMath math="S^{2m}" /> の連続な自己写像 <InlineMath math="f" /> で、<InlineMath math="\deg f = 2" /> のものは、<InlineMath math="(-1)^{2m+1} = -1" /> と <InlineMath math="1" /> のどちらとも異なるので、不動点も、<InlineMath math="f(x) = -x" /> となる点も、あわせもつ。例えば、<InlineMath math="\Sigma^{2m-1} p_2" /> がそうである。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度の定義の広がりを述べておきます。</p>

            <ContentBox type="remark" title="写像度の一般化">
                <p>写像度は、球面だけでなく、向き付けられた閉多様体の間の写像に対しても、定義されます（第7章の基本類を使います）。また、ブラウワーの不動点定理は、レフシェッツの不動点定理（5.6 節）に拡張されます。そこでは、不動点の存在が、写像が誘導するホモロジー群の準同型のトレースで、判定されます。球面の写像度は、局所的にも定義でき、各点の周りでの写像の向きと、被覆の枚数を表すので、横断的な写像では、逆像の点の符号付きの個数に、等しくなります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像度は、<InlineMath math="H_n(S^n)" /> への作用の倍率で、合成で乗法的、ホモトピー不変である（Proposition 4.3-1）。</li>
                    <li>懸垂で写像度は変わらず、反射の写像度は <InlineMath math="-1" />、<InlineMath math="z \mapsto z^k" /> の写像度は <InlineMath math="k" /> である（Proposition 4.3-2、4.3-3）。</li>
                    <li>対蹠写像の写像度は <InlineMath math="(-1)^{n+1}" /> で、不動点や対蹠点の存在を判定できる（Proposition 4.3-4、4.3-5）。</li>
                    <li>毛玉の定理（Theorem 4.3-1）とブラウワーの不動点定理（Theorem 4.3-2）が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
