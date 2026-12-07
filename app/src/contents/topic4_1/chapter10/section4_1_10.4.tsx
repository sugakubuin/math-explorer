import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpectralTheoremSelfAdjoint() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有限次元の対称行列は <InlineMath math="\displaystyle A = \sum \lambda_k P_k" />（<InlineMath math="P_k" /> は固有空間への射影）と分解できました。無限次元では固有値がないこともあるので、和を射影値の測度による積分に置き換えます。これがスペクトル定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影値測度</h2>
            <p className="leading-relaxed">前節の <InlineMath math="E(B) = 1_B(A)" /> がもつ性質を、公理として取り出します。</p>

            <ContentBox type="definition" title="Definition 10.4-1 (射影値測度)">
                <p>可測空間 <InlineMath math="(\Omega, \mathcal{B})" /> の各 <InlineMath math="B \in \mathcal{B}" /> に直交射影 <InlineMath math="E(B)" /> を対応させ、次を満たすものを<b>射影値測度（projection-valued measure）</b>、またはスペクトル測度という。</p>
                <p>(1)</p>
                <BlockMath math="\begin{aligned} &E(\varnothing) = 0, \\ &E(\Omega) = I \end{aligned}" />
                <p>である。</p>
                <p>(2)</p>
                <BlockMath math="E(B \cap C) = E(B)E(C)" />
                <p>である。</p>
                <p>(3) 互いに素な <InlineMath math="B_n" /> に対し、</p>
                <BlockMath math="E(\bigcup B_n)x = \sum_n E(B_n)x" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-1 (有限次元と掛け算)">
                <p>固有値 <InlineMath math="\lambda_k" /> の固有射影 <InlineMath math="P_k" /> に対し <InlineMath math="\displaystyle E(B) = \sum_{\lambda_k \in B}P_k" /> は射影値測度である。<InlineMath math="L^2(\mu)" /> では、可測関数 <InlineMath math="m" /> に対し <InlineMath math="E(B)" /> を <InlineMath math="1_{m^{-1}(B)}" /> の掛け算とすると射影値測度になる。</p>
            </ContentBox>
            <p className="leading-relaxed">射影値測度があると、有界可測関数 <InlineMath math="f" /> の積分 <InlineMath math="\int f\,dE" /> が定義できます。単関数 <InlineMath math="\displaystyle \sum c_k1_{B_k}" /> には <InlineMath math="\displaystyle \sum c_kE(B_k)" /> を対応させ、一様近似で拡張します。このとき <InlineMath math="\mu_x(B) = \langle E(B)x,x\rangle" /> は測度で</p>
            <BlockMath math="\Bigl\|\int f\,dE\,x\Bigr\|^2 = \int |f|^2\,d\mu_x" />
            <p className="leading-relaxed">が成り立ちます。単関数では <InlineMath math="E(B_k)x" /> の直交性から確かめられ、一般の場合は極限をとります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル定理</h2>
            <p className="leading-relaxed">有界自己共役作用素は、射影値測度の積分として表せます。</p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (有界自己共役作用素のスペクトル定理)">
                <p><InlineMath math="A" /> を複素ヒルベルト空間の有界自己共役作用素とする。<InlineMath math="\sigma(A)" /> のボレル集合上の射影値測度 <InlineMath math="E" /> で</p>
                <BlockMath math="A = \int_{\sigma(A)} \lambda\,dE(\lambda)" />
                <p>を満たすものがただ1つ存在する。このとき有界ボレル関数 <InlineMath math="f" /> に対し</p>
                <BlockMath math="f(A) = \int f\,dE" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E(B) = 1_B(A)" /> とする。Theorem 10.3-3 より各 <InlineMath math="E(B)" /> は直交射影で、(1)(2) は関数の等式から従う。(3) は、部分和の指示関数が一様有界に各点収束することと強収束の性質による。このとき <InlineMath math="\langle E(B)x,x\rangle = \mu_x(B)" /> なので、単関数、次に一様近似により <InlineMath math="f(A) = \int f\,dE" /> を得る。とくに <InlineMath math="f(\lambda) = \lambda" /> で <InlineMath math="A" /> の表示になる。</p>
                <p>一意性を示す。<InlineMath math="F" /> も条件を満たすとする。積分は積を保つので <InlineMath math="p(A) = \int p\,dF" /> である。よって <InlineMath math="\int p\,d\langle F x,x\rangle = \langle p(A)x,x\rangle = \int p\,d\mu_x" /> となる。多項式は <InlineMath math="C(\sigma(A))" /> で稠密なので測度が一致し、<InlineMath math="\langle F(B)x,x\rangle = \langle E(B)x,x\rangle" />、したがって <InlineMath math="F = E" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="E_\lambda = E((-\infty,\lambda])" /> を<b>単位の分解（resolution of the identity）</b>といい、上の式は <InlineMath math="A = \int\lambda\,dE_\lambda" /> とも書かれます。固有値は <InlineMath math="E" /> の1点の値として現れます。</p>

            <ContentBox type="theorem" title="Theorem 10.4-2 (固有値とスペクトルの特徴)">
                <p>実数 <InlineMath math="\lambda_0" /> に対して次が成り立つ。ただし <InlineMath math="\sigma(A)" /> の外では <InlineMath math="E = 0" /> とみなす。</p>
                <p>(1) <InlineMath math="E(\{\lambda_0\})" /> は <InlineMath math="\mathrm{Ker}(A - \lambda_0)" /> への直交射影である。</p>
                <p>(2) <InlineMath math="\lambda_0 \in \sigma(A)" /> は、すべての <InlineMath math="\varepsilon > 0" /> で <InlineMath math="E((\lambda_0 - \varepsilon, \lambda_0 + \varepsilon)) \ne 0" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\|(A - \lambda_0)x\|^2 = \int(\lambda - \lambda_0)^2\,d\mu_x" /> なので、<InlineMath math="Ax = \lambda_0x" /> は <InlineMath math="\mu_x" /> が <InlineMath math="\{\lambda_0\}" /> に集中すること、すなわち <InlineMath math="E(\{\lambda_0\})x = x" /> と同値である。</p>
                <p>(2) ある <InlineMath math="\varepsilon" /> で <InlineMath math="E" /> の値が <InlineMath math="0" /> ならば、<InlineMath math="\|(A-\lambda_0)x\| \ge \varepsilon\|x\|" /> となり可逆である。すべての <InlineMath math="\varepsilon" /> で <InlineMath math="0" /> でなければ、値域の単位ベクトル <InlineMath math="x_\varepsilon" /> は <InlineMath math="\|(A-\lambda_0)x_\varepsilon\| \le \varepsilon" /> を満たすので、<InlineMath math="\lambda_0 \in \sigma(A)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固有値だけからなる場合を確認します。</p>

            <ContentBox type="example" title="Example 10.4-2 (コンパクト自己共役作用素)">
                <p>コンパクトな <InlineMath math="A" /> では、<InlineMath math="E" /> は固有値の上に集中し、<InlineMath math="\displaystyle A = \sum_n\lambda_nE(\{\lambda_n\})" /> となる。これは Theorem 9.3-2 の展開である。</p>
            </ContentBox>
            <p className="leading-relaxed">固有値がない場合は、<InlineMath math="E" /> は連続的に分布します。</p>

            <ContentBox type="example" title="Example 10.4-3 (連続スペクトル)">
                <p><InlineMath math="(Af)(t) = tf(t)" /> では <InlineMath math="E_\lambda" /> は <InlineMath math="1_{[0,\lambda]}" /> の掛け算で、<InlineMath math="\lambda" /> について強連続に <InlineMath math="0" /> から <InlineMath math="I" /> まで増加する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">掛け算作用素への表現</h2>
            <p className="leading-relaxed">スペクトル定理は、「自己共役作用素は本質的に掛け算作用素である」とも表せます。</p>

            <ContentBox type="theorem" title="Theorem 10.4-3 (掛け算作用素表示)">
                <p><InlineMath math="H" /> を可分とする。有限測度空間の直和 <InlineMath math="(\Omega, \mu)" />、有界実可測関数 <InlineMath math="m" />、ユニタリ作用素 <InlineMath math="U : H \to L^2(\mu)" /> で、次を満たすものがある。</p>
                <BlockMath math="(UAU^{-1}g)(\omega) = m(\omega)g(\omega)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \ne 0" /> に対し、<InlineMath math="H_x = \overline{\{f(A)x \mid f \in C(\sigma(A))\}}" /> とする。<InlineMath math="\|f(A)x\|^2 = \int|f|^2d\mu_x" /> なので、<InlineMath math="f(A)x \mapsto f" /> はユニタリ作用素 <InlineMath math="H_x \to L^2(\mu_x)" /> に拡張され、<InlineMath math="A" /> は <InlineMath math="\lambda" /> の掛け算になる。<InlineMath math="H_x" /> と <InlineMath math="H_x^\perp" /> は <InlineMath math="A" /> で不変である。可分性より、稠密な列 <InlineMath math="(y_k)" /> を順に使って、互いに直交する <InlineMath math="H_{x_n}" /> の直和で <InlineMath math="H" /> を表せる（<InlineMath math="x_n" /> は <InlineMath math="y_n" /> の、それまでの直和の直交補空間への射影）。<InlineMath math="\|x_n\|" /> を <InlineMath math="2^{-n}" /> 以下に定数倍しておき、<InlineMath math="\Omega" /> を <InlineMath math="\sigma(A)" /> の可算個のコピーの直和、<InlineMath math="m(\lambda) = \lambda" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明で使った <InlineMath math="x" /> と <InlineMath math="H_x" /> の関係を例で見ておきます。</p>

            <ContentBox type="example" title="Example 10.4-4 (巡回ベクトル)">
                <p><InlineMath math="H_x = H" /> となる <InlineMath math="x" /> を<b>巡回ベクトル</b>という。<InlineMath math="(Af)(t) = tf(t)" /> では定数関数 <InlineMath math="1" /> が巡回ベクトルである。<InlineMath math="A = I" /> は <InlineMath math="\dim H \ge 2" /> なら巡回ベクトルをもたない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="3つの定式化">
                <p>スペクトル定理には、射影値測度の積分、関数計算、掛け算作用素表示という3つの形があり、互いに行き来できます。目的に応じて使い分けます。解析的な評価には掛け算の形が、代数的な操作には関数計算が、物理的な解釈には射影値測度が便利です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影値測度は、直交射影を値にもつ測度である（Definition 10.4-1）。</li>
                    <li>有界自己共役作用素は <InlineMath math="A = \int\lambda\,dE(\lambda)" /> とただ1通りに表される（Theorem 10.4-1）。</li>
                    <li>固有値とスペクトルは <InlineMath math="E" /> で判定でき、<InlineMath math="A" /> は掛け算作用素とユニタリ同値である（Theorem 10.4-2、Theorem 10.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
