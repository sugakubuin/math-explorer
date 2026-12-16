import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InvariantMeasuresAndLiouville() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">これまでは、個々の軌道や、不変な集合の位相的な構造に注目してきました。第8章では、軌道が空間の中でどのように分布するかという、測度論的な側面を調べます。本節では、時間発展で保存される測度（不変測度）を定義し、その存在と、微分方程式の流れに対するリウヴィルの定理を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変測度</h2>

            <ContentBox type="definition" title="Definition 8.1-1 (不変測度)">
                <p>可測空間 <InlineMath math="(X,\mathcal{B})" /> 上の可測写像 <InlineMath math="f:X\to X" /> と確率測度 <InlineMath math="\mu" /> が、すべての可測集合 <InlineMath math="A\in\mathcal{B}" /> に対して、次を満たすとき、<InlineMath math="\mu" /> を <InlineMath math="f" /> の<b>不変測度（invariant measure）</b>といい、<InlineMath math="f" /> は <InlineMath math="\mu" /> を<b>保存する</b>という。</p>
                <BlockMath math="\mu(f^{-1}(A)) = \mu(A)" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (回転と2倍写像)">
                <p>円周 <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> 上のルベーグ測度 <InlineMath math="m" /> は、回転 <InlineMath math="R_\alpha(x) = x+\alpha" /> の不変測度である。ルベーグ測度は、平行移動で不変だからである。また、2倍写像 <InlineMath math="T(x) = 2x\bmod1" /> に対しても、<InlineMath math="T^{-1}(A) = \tfrac12A\cup\bigl(\tfrac12A+\tfrac12\bigr)" /> は、2つの、測度が <InlineMath math="m(A)/2" /> の集合の和なので、<InlineMath math="m(T^{-1}(A)) = m(A)" /> となり、<InlineMath math="m" /> は不変である。</p>
            </ContentBox>
            <p className="leading-relaxed">不変性は、積分を用いても言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (積分による特徴づけ)">
                <p><InlineMath math="\mu" /> が <InlineMath math="f" /> の不変測度であることは、すべての有界可測関数 <InlineMath math="\varphi" /> について、次が成り立つことと同値である。</p>
                <BlockMath math="\int_X\varphi\circ f\,d\mu = \int_X\varphi\,d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は、<InlineMath math="\varphi = 1_A" /> とおけば、<InlineMath math="1_A\circ f = 1_{f^{-1}(A)}" /> から従う。必要性：不変性から、特性関数について等式が成り立つ。積分の線形性から、単純関数でも成り立つ。有界可測関数は、一様収束する単純関数の列で近似できるので、極限をとって、一般の <InlineMath math="\varphi" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周期軌道上の測度も、不変測度の例です。</p>

            <ContentBox type="example" title="Example 8.1-2 (周期軌道上の測度)">
                <p>周期 <InlineMath math="n" /> の周期軌道 <InlineMath math="\{p,f(p),\ldots,f^{n-1}(p)\}" /> 上の一様な確率測度 <InlineMath math="\displaystyle \mu = \frac1n\sum_{k=0}^{n-1}\delta_{f^k(p)}" /> は、不変測度である。実際、<InlineMath math="\displaystyle \int\varphi\circ f\,d\mu = \frac1n\sum_{k=0}^{n-1}\varphi(f^{k+1}(p))" /> は、<InlineMath math="f^n(p) = p" /> から <InlineMath math="\int\varphi\,d\mu" /> に等しい。</p>
            </ContentBox>
            <p className="leading-relaxed">コンパクト空間上の連続写像には、必ず不変測度が存在します。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (クリロフ＝ボゴリューボフの定理)">
                <p><InlineMath math="X" /> をコンパクト距離空間、<InlineMath math="f:X\to X" /> を連続写像とする。このとき、<InlineMath math="f" /> は、ボレル確率測度である不変測度をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>点 <InlineMath math="x\in X" /> をとり、次の確率測度を考える。</p>
                <BlockMath math="\mu_n = \frac1n\sum_{k=0}^{n-1}\delta_{f^k(x)}" />
                <p><InlineMath math="C(X)" /> は可分なので、リース＝マルコフの定理とバナッハ＝アラオグルの定理により、確率測度の空間は弱*位相でコンパクトで、部分列 <InlineMath math="\mu_{n_j}\to\mu" /> がとれる。連続関数 <InlineMath math="\varphi" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\Bigl|\int\varphi\circ f\,d\mu_n-\int\varphi\,d\mu_n\Bigr| \\ &\quad = \frac1n\bigl|\varphi(f^n(x))-\varphi(x)\bigr| \\ &\quad \le \frac{2\|\varphi\|_\infty}{n} \end{aligned}" />
                <p><InlineMath math="n = n_j\to\infty" /> とすると、<InlineMath math="\varphi\circ f" /> も連続なので、<InlineMath math="\int\varphi\circ f\,d\mu = \int\varphi\,d\mu" /> を得る。連続関数の積分が一致する2つのボレル確率測度は等しいので（リースの表現定理の一意性）、<InlineMath math="\mu\circ f^{-1} = \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ロジスティック写像の例では、不変測度の密度を、具体的に求められます。</p>

            <ContentBox type="example" title="Example 8.1-3 (ロジスティック写像の不変密度)">
                <p><InlineMath math="f_4(x) = 4x(1-x)" /> は、密度 <InlineMath math="\rho(x) = 1/(\pi\sqrt{x(1-x)})" /> の測度を保存する。<InlineMath math="x\in(0,1)" /> の逆像は <InlineMath math="y_\pm = (1\pm\sqrt{1-x})/2" /> で、<InlineMath math="|f_4'(y_\pm)| = 4\sqrt{1-x}" />、<InlineMath math="y_\pm(1-y_\pm) = x/4" /> から <InlineMath math="\rho(y_\pm) = 2/(\pi\sqrt x)" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\sum_\pm\frac{\rho(y_\pm)}{|f_4'(y_\pm)|} = \frac{2}{4\sqrt{1-x}}\cdot\frac{2}{\pi\sqrt x} = \rho(x)" />
                <p>区間 <InlineMath math="A" /> の逆像は、2つの単調な枝上の区間で、各枝で変数変換により、<InlineMath math="\displaystyle \int_{f^{-1}(A)}\rho\,dy = \int_A\sum_\pm\rho(y_\pm)/|f_4'(y_\pm)|\,dx = \int_A\rho\,dx" /> となり、不変性が従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">流れの不変測度とリウヴィルの定理</h2>
            <p className="leading-relaxed">微分方程式 <InlineMath math="\dot x = f(x)" /> の流れ <InlineMath math="\varphi_t" />（全時間で定義されるとする）について、測度 <InlineMath math="\mu" /> が、すべての <InlineMath math="t" /> で <InlineMath math="\mu(\varphi_t(A)) = \mu(A)" /> を満たすとき、<InlineMath math="\mu" /> を流れの不変測度とよびます。連続な正の密度 <InlineMath math="\rho" /> をもつ測度 <InlineMath math="\rho\,dx" /> について、次の判定条件があります。</p>

            <ContentBox type="proposition" title="Proposition 8.1-2 (密度付き測度の不変性)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級のベクトル場とし、<InlineMath math="\rho>0" /> を <InlineMath math="C^1" /> 級の関数とする。測度 <InlineMath math="\mu = \rho\,dx" /> が流れ <InlineMath math="\varphi_t" /> の不変測度であることは、次が成り立つことと同値である。</p>
                <BlockMath math="\operatorname{div}(\rho f) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J_t(x) = \det D\varphi_t(x)" /> とおく。<InlineMath math="D\varphi_t(x)" /> は線形化方程式の基本行列なので、3-5 微分方程式II の Proposition 2.3-1（リウヴィルの公式）により、<InlineMath math="\displaystyle J_t(x) = \exp\int_0^t\operatorname{div}f(\varphi_s(x))\,ds>0" /> である。変数変換の公式から、可測集合 <InlineMath math="A" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mu(\varphi_t(A)) = \int_A\rho(\varphi_t(x))\,J_t(x)\,dx" />
                <p><InlineMath math="g_t(x) = \rho(\varphi_t(x))J_t(x)" /> を <InlineMath math="t" /> で微分すると、<InlineMath math="\partial_t\rho(\varphi_t(x)) = \nabla\rho\cdot f(\varphi_t(x))" /> と <InlineMath math="\partial_tJ_t = \operatorname{div}f(\varphi_t(x))\,J_t" /> から、次を得る。</p>
                <BlockMath math="\partial_tg_t(x) = \operatorname{div}(\rho f)(\varphi_t(x))\,J_t(x)" />
                <p><InlineMath math="\operatorname{div}(\rho f) = 0" /> ならば、<InlineMath math="g_t = g_0 = \rho" /> で、<InlineMath math="\mu(\varphi_t(A)) = \mu(A)" /> である。逆に、不変なら、すべての <InlineMath math="A" /> で <InlineMath math="\displaystyle \int_A(g_t-\rho)\,dx = 0" /> で、<InlineMath math="g_t-\rho" /> は連続なので <InlineMath math="g_t = \rho" /> となる。<InlineMath math="t = 0" /> で微分して、<InlineMath math="\operatorname{div}(\rho f) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\rho = 1" /> の場合が、次のリウヴィルの定理です。</p>

            <ContentBox type="corollary" title="Corollary 8.1-1 (リウヴィルの定理)">
                <p><InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f" /> が、<InlineMath math="\operatorname{div}f = 0" /> を満たすならば、その流れは、ルベーグ測度を保存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.1-2 で、<InlineMath math="\rho = 1" /> とおけばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ハミルトン系は、リウヴィルの定理の典型的な応用です。</p>

            <ContentBox type="example" title="Example 8.1-4 (ハミルトン系)">
                <p>1自由度のハミルトン系 <InlineMath math="\dot q = \partial H/\partial p,\ \dot p = -\partial H/\partial q" /> の発散は、<InlineMath math="\partial^2H/\partial q\partial p-\partial^2H/\partial p\partial q = 0" /> なので、流れは、面積を保存する。たとえば、単振り子 <InlineMath math="H = p^2/2+1-\cos q" /> でも、位相空間の面積が保存される。</p>
            </ContentBox>

            <p className="leading-relaxed">不変測度の存在と、その選択について注意します。</p>

            <ContentBox type="remark" title="不変測度の存在と選択">
                <p>Theorem 8.1-1 は、不変測度の存在だけを主張し、一意性は主張しません。実際、周期点が複数あれば、それぞれの周期軌道上の測度（Example 8.1-2）が、別々の不変測度になります。したがって、どの不変測度に注目するかが問題になります。物理的に意味のある測度は、ルベーグ測度に関して、ほとんどすべての初期点の時間平均を与えるものです（次節）。また、アトラクターのある系（体積が縮む系）では、ルベーグ測度は不変にならないので、アトラクター上の特別な不変測度（SRB 測度）が重要になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不変測度は、<InlineMath math="\mu(f^{-1}(A)) = \mu(A)" /> を満たす確率測度で、積分でも特徴づけられる（Definition 8.1-1、Proposition 8.1-1）。</li>
                    <li>コンパクト距離空間上の連続写像には、不変測度が存在する（Theorem 8.1-1）。</li>
                    <li>密度付き測度が流れで不変であることは、<InlineMath math="\operatorname{div}(\rho f) = 0" /> と同値で、特に <InlineMath math="\operatorname{div}f = 0" /> なら、ルベーグ測度が保存される（Proposition 8.1-2、Corollary 8.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
