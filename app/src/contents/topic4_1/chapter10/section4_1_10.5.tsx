import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpectralTheoremNormal() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">正規作用素は、可換な2つの自己共役作用素 <InlineMath math="A, B" /> を使って <InlineMath math="T = A + iB" /> と書けました。<InlineMath math="A" /> と <InlineMath math="B" /> のスペクトル分解を同時に行うと、複素平面上の射影値測度による分解が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可換な作用素の同時分解</h2>
            <p className="leading-relaxed">まず、可換性が関数計算に受け継がれることを確かめます。以下、<InlineMath math="H" /> は複素ヒルベルト空間です。</p>

            <ContentBox type="lemma" title="Lemma 10.5-1 (可換性の継承)">
                <p><InlineMath math="A" /> を有界自己共役作用素、<InlineMath math="C \in B(H)" /> が <InlineMath math="CA = AC" /> を満たすとする。このとき有界ボレル関数 <InlineMath math="f" /> に対し</p>
                <BlockMath math="Cf(A) = f(A)C" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式では明らかで、一様近似により連続関数で成り立つ。有界ボレル関数 <InlineMath math="f" /> で <InlineMath math="\langle f(A)x, C^\ast y\rangle = \langle f(A)Cx, y\rangle" /> がすべての <InlineMath math="x, y" /> で成り立つものの全体は、有界収束定理により一様有界な各点収束で閉じる。よってすべての有界ボレル関数で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="AB = BA" /> ならば、それぞれのスペクトル射影 <InlineMath math="E_A(B_1)" /> と <InlineMath math="E_B(B_2)" /> も可換です。</p>

            <ContentBox type="example" title="Example 10.5-1 (有限次元の同時対角化)">
                <p>可換なエルミート行列は、共通の正規直交固有基底をもつ。固有値の組 <InlineMath math="(a,b)" /> ごとの共通固有空間への射影が、同時分解を与える。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの射影値測度の積を、平面上の射影値測度に拡張します。</p>

            <ContentBox type="theorem" title="Theorem 10.5-1 (同時スペクトル分解)">
                <p><InlineMath math="A, B" /> を可換な有界自己共役作用素、<InlineMath math="R = \sigma(A)\times\sigma(B)" /> とする。<InlineMath math="R" /> 上の射影値測度 <InlineMath math="E" /> で、ボレル集合 <InlineMath math="B_1, B_2" /> に対し</p>
                <BlockMath math="E(B_1\times B_2) = E_A(B_1)E_B(B_2)" />
                <p>となるものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f(s,t) = \sum_i g_i(s)h_i(t)" />（<InlineMath math="g_i, h_i" /> は連続）に <InlineMath math="\displaystyle \Phi(f) = \sum g_i(A)h_i(B)" /> を対応させる。<InlineMath math="\sigma(A)" /> と <InlineMath math="\sigma(B)" /> を直径の小さいボレル集合 <InlineMath math="\Delta_j" />、<InlineMath math="\Delta'_k" /> に分割し、点 <InlineMath math="s_j, t_k" /> を選ぶ。<InlineMath math="P_{jk} = E_A(\Delta_j)E_B(\Delta'_k)" /> は互いに直交する射影で和が <InlineMath math="I" /> なので</p>
                <BlockMath math="\Bigl\|\sum_{j,k} f(s_j,t_k)P_{jk}\Bigr\| \le \max_R |f|" />
                <p>である。分割を細かくすると左辺の作用素は <InlineMath math="\Phi(f)" /> にノルム収束するので、<InlineMath math="\displaystyle \|\Phi(f)\| \le \max_R|f|" /> となり、<InlineMath math="\Phi" /> は矛盾なく定まる。このような <InlineMath math="f" /> は <InlineMath math="C(R)" /> で稠密なので、<InlineMath math="\Phi" /> は <InlineMath math="C(R)" /> に拡張され、積と随伴を保つ。<InlineMath math="f \ge 0" /> ならば <InlineMath math="\Phi(f) = \Phi(\sqrt f)^2 \ge 0" /> である。よって <InlineMath math="f \mapsto \langle\Phi(f)x,x\rangle" /> は <InlineMath math="C(R)" /> 上の正の汎関数で、リース＝マルコフ＝角谷の表現定理により測度 <InlineMath math="\mu_x" /> の積分になる。あとは Theorem 10.3-3 と Theorem 10.4-1 と同じ手順で射影値測度 <InlineMath math="E" /> が得られる。<InlineMath math="f = g(s)h(t)" /> に対する等式を有界ボレル関数に広げれば、積の公式が従う。一意性は、長方形がボレル集合族を生成することによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで使った表現定理は、コンパクトな空間の正の線形汎関数が測度の積分で表されることを述べる定理です（§5.2 備考）。区間の場合の Theorem 5.2-3 の一般化で、証明は省略します。</p>

            <ContentBox type="example" title="Example 10.5-2 (2変数の掛け算)">
                <p><InlineMath math="L^2((0,1)^2)" /> で <InlineMath math="A" /> を <InlineMath math="s" /> の、<InlineMath math="B" /> を <InlineMath math="t" /> の掛け算とすると、<InlineMath math="E(Q)" /> は <InlineMath math="1_Q(s,t)" /> の掛け算である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規作用素のスペクトル定理</h2>
            <p className="leading-relaxed">複素平面を <InlineMath math="\mathbb{R}^2" /> と同一視して、主定理を得ます。</p>

            <ContentBox type="theorem" title="Theorem 10.5-2 (有界正規作用素のスペクトル定理)">
                <p><InlineMath math="T" /> を有界正規作用素とする。<InlineMath math="\sigma(T)" /> 上の射影値測度 <InlineMath math="E" /> で</p>
                <BlockMath math="T = \int_{\sigma(T)} z\,dE(z)" />
                <p>を満たすものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T = A + iB" />（Theorem 8.3-3）に Theorem 10.5-1 を使い、<InlineMath math="z = s + it" /> とすると</p>
                <BlockMath math="\int z\,dE = \int s\,dE + i\int t\,dE = A + iB" />
                <p>である。次に <InlineMath math="E" /> が <InlineMath math="\sigma(T)" /> に集中することを示す。<InlineMath math="z_0 \notin \sigma(T)" /> の小さな円板 <InlineMath math="D" /> をとる。<InlineMath math="x \in \mathrm{Ran}\,E(D)" /> は <InlineMath math="\|(T - z_0)x\| \le r\|x\|" />（<InlineMath math="r" /> は半径）を満たす。<InlineMath math="r < 1/\|(T-z_0)^{-1}\|" /> ならば <InlineMath math="x = 0" /> なので <InlineMath math="E(D) = 0" /> である。可算個の円板で覆えば、<InlineMath math="\sigma(T)" /> の外で <InlineMath math="E = 0" /> となる。</p>
                <p>一意性を示す。<InlineMath math="F" /> が条件を満たせば、<InlineMath math="A = \int\mathrm{Re}\,z\,dF" />、<InlineMath math="B = \int\mathrm{Im}\,z\,dF" /> である。Theorem 10.4-1 の一意性より、<InlineMath math="F" /> の2つの周辺の射影値測度は <InlineMath math="E_A" />、<InlineMath math="E_B" /> になる。よって <InlineMath math="F(B_1\times B_2) = E_A(B_1)E_B(B_2)" /> で、<InlineMath math="F = E" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この分解から、正規作用素の関数計算が得られます。</p>

            <ContentBox type="corollary" title="Corollary 10.5-1 (正規作用素の関数計算)">
                <p><InlineMath math="\sigma(T)" /> 上の有界ボレル関数 <InlineMath math="f" /> に <InlineMath math="f(T) = \int f\,dE" /> を対応させると、積と随伴が保たれ、連続な <InlineMath math="f" /> では</p>
                <BlockMath math="\begin{aligned} &\|f(T)\| = \max_{\sigma(T)}|f|, \\ &\sigma(f(T)) = f(\sigma(T)) \end{aligned}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代数的性質は射影値測度の積分の性質である。<InlineMath math="\|f(T)\| \le \max|f|" /> は常に成り立つ。<InlineMath math="z_0 \in \sigma(T)" /> の任意の近傍 <InlineMath math="D" /> で <InlineMath math="E(D) \ne 0" /> なので（そうでないと <InlineMath math="z_0 \in \rho(T)" /> になる）、<InlineMath math="\mathrm{Ran}\,E(D)" /> の単位ベクトルは <InlineMath math="\displaystyle \|(f(T) - f(z_0))x\| \le \sup_D|f - f(z_0)|" /> を満たす。よって <InlineMath math="f(z_0) \in \sigma(f(T))" /> で、ノルムの等式も従う。逆に <InlineMath math="\mu \notin f(\sigma(T))" /> ならば <InlineMath math="g = 1/(f - \mu)" /> が連続で、<InlineMath math="g(T)" /> が <InlineMath math="f(T) - \mu" /> の逆になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ユニタリ作用素の場合を確認します。</p>

            <ContentBox type="example" title="Example 10.5-3 (ユニタリ作用素)">
                <p>ユニタリ作用素 <InlineMath math="U" /> のスペクトルは単位円周に含まれ、<InlineMath math="U = \int e^{i\theta}\,dE(\theta)" /> と書ける。<InlineMath math="K = \int\theta\,dE(\theta)" />（<InlineMath math="\theta \in [0,2\pi)" />）は有界自己共役で <InlineMath math="U = e^{iK}" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="C*環の視点">
                <p>正規作用素 <InlineMath math="T" /> と <InlineMath math="I" /> が生成する閉部分*環は、可換 C*環です。ゲルファント＝ナイマルクの定理は、それが <InlineMath math="C(\sigma(T))" /> と同型であることを述べます。本節の関数計算はその具体的な形で、作用素環論はこの視点を非可換な場合へ広げた理論です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可換な自己共役作用素の対は、平面上の射影値測度で同時に分解される（Theorem 10.5-1）。</li>
                    <li>有界正規作用素は <InlineMath math="T = \int z\,dE(z)" /> とただ1通りに表される（Theorem 10.5-2）。</li>
                    <li>連続関数計算とスペクトル写像定理が成り立つ（Corollary 10.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
