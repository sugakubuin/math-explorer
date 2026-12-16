import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KolmogorovExtension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、与えられた確率過程から有限次元分布を取り出しました。実際の問題では順序が逆で、「どの時刻の組もこう分布してほしい」という指定が先にあり、それを実現する確率過程があるかどうかが問題になります。</p>

            <p className="leading-relaxed">たとえば、独立な確率変数の無限列や、後で扱うブラウン運動は、このようにして存在が問われます。答えは簡単で、指定どうしが矛盾していなければ必ず存在します。これがコルモゴロフの拡張定理です。この節ではその証明を与え、平均と共分散だけで分布が決まるガウス過程を構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一貫した分布族</h2>

            <p className="leading-relaxed">有限次元分布であれば当然満たす性質が2つあります。時刻の順番を入れ替えれば座標も入れ替わること、そして時刻を1つ忘れれば周辺分布になることです。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (一貫性)">
                <p>相異なる時刻の組ごとに <InlineMath math="\mathbb{R}^n" /> 上の確率測度 <InlineMath math="\mu_{t_1 \ldots t_n}" /> が与えられているとする。次の2つを満たすとき、この族は<b>一貫性</b>（両立条件、consistency）をもつという。</p>
                <p className="mt-2">(1) 添字の任意の置換 <InlineMath math="\sigma" /> と、座標を同じ順に並べ替えた集合について、測度の値が変わらない。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}^n" /> のボレル集合 <InlineMath math="B" /> について次が成り立つ。</p>
                <BlockMath math="\mu_{t_1 \ldots t_{n+1}}(B \times \mathbb{R}) = \mu_{t_1 \ldots t_n}(B)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (直積測度の族)">
                <p>各 <InlineMath math="t" /> に <InlineMath math="\mathbb{R}" /> 上の確率測度 <InlineMath math="\nu_t" /> を与え、<InlineMath math="\mu_{t_1 \ldots t_n} = \nu_{t_1} \times \cdots \times \nu_{t_n}" /> とする。直積測度は順序の入れ替えと両立し、<InlineMath math="\nu_{t_{n+1}}(\mathbb{R}) = 1" /> より <InlineMath math="(B \times \mathbb{R})" /> の値は <InlineMath math="B" /> の値に等しい。したがって一貫性をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">拡張定理の証明では、ボレル集合を内側からコンパクト集合で近似することが鍵になります。まずこの性質を確かめます。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (内部正則性)">
                <p><InlineMath math="\mu" /> を <InlineMath math="\mathbb{R}^n" /> 上の確率測度とする。任意のボレル集合 <InlineMath math="B" /> と <InlineMath math="\varepsilon > 0" /> に対して、コンパクト集合 <InlineMath math="K \subset B" /> で <InlineMath math="\mu(B \setminus K) < \varepsilon" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\varepsilon" /> に対して、閉集合 <InlineMath math="F" /> と開集合 <InlineMath math="G" /> で <InlineMath math="F \subset B \subset G" />、<InlineMath math="\mu(G \setminus F) < \varepsilon" /> となるものがある集合 <InlineMath math="B" /> の全体を <InlineMath math="\mathcal{A}" /> とする。<InlineMath math="\mathcal{A}" /> は補集合で閉じている。<InlineMath math="B_k \in \mathcal{A}" /> に対して誤差 <InlineMath math="\varepsilon 2^{-k-1}" /> の <InlineMath math="F_k, G_k" /> をとると、<InlineMath math="\displaystyle \bigcup G_k" /> は開集合で、有限個の和 <InlineMath math="\displaystyle \bigcup_{k \leq m} F_k" /> は閉集合である。<InlineMath math="m" /> を大きくとれば差の測度は <InlineMath math="\varepsilon" /> より小さくなる。よって <InlineMath math="\mathcal{A}" /> はシグマ加法族である。閉集合 <InlineMath math="F" /> は、距離が <InlineMath math="1/k" /> 未満の点全体という開集合の減少列の共通部分だから <InlineMath math="\mathcal{A}" /> に属する。ゆえに <InlineMath math="\mathcal{A}" /> はすべてのボレル集合を含む。最後に、閉集合 <InlineMath math="F" /> は半径 <InlineMath math="R" /> の閉球との共通部分というコンパクト集合で、測度の意味でいくらでも近似できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コルモゴロフの拡張定理</h2>

            <p className="leading-relaxed">過程をつくる確率空間として、<InlineMath math="T" /> 上の関数全体 <InlineMath math="\mathbb{R}^T" /> を使います。有限個の座標についての条件で定まる集合を筒集合といい、それらが生成するシグマ加法族を考えます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (コルモゴロフの拡張定理)">
                <p>一貫性をもつ族 <InlineMath math="(\mu_{t_1 \ldots t_n})" /> に対して、<InlineMath math="\mathbb{R}^T" /> の筒集合が生成するシグマ加法族の上の確率測度 <InlineMath math="P" /> で、座標過程 <InlineMath math="X_t(\omega) = \omega(t)" /> の有限次元分布がこの族になるものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>筒集合 <InlineMath math="A = \{ \omega : (\omega(t_1), \ldots, \omega(t_n)) \in B \}" /> に <InlineMath math="\mu_0(A) = \mu_{t_1 \ldots t_n}(B)" /> を対応させる。一貫性より表し方によらず、筒集合の全体は有限加法族で、<InlineMath math="\mu_0" /> は有限加法的である。</p>
                <p className="mt-2">ホップの拡張定理を使うには、筒集合の減少列 <InlineMath math="A_k" /> が <InlineMath math="\displaystyle \bigcap A_k = \emptyset" /> を満たすとき <InlineMath math="\mu_0(A_k) \to 0" /> を示せばよい。<InlineMath math="\mu_0(A_k) \geq \delta > 0" /> と仮定する。座標を並べ直し、必要なら同じ集合を繰り返して、時刻の列 <InlineMath math="t_1, t_2, \ldots" /> があり、<InlineMath math="A_k" /> は最初の <InlineMath math="k" /> 個の座標が <InlineMath math="B_k" /> に入るという条件だとしてよい（関わる時刻が有限個しかない場合は、条件に現れない時刻を補う。<InlineMath math="T" /> が有限なら定理は明らかである）。</p>
                <p className="mt-2">内部正則性より、コンパクト集合 <InlineMath math="K_k \subset B_k" /> で <InlineMath math="\mu_{t_1 \ldots t_k}(B_k \setminus K_k) < \delta 2^{-k-1}" /> となるものをとる。<InlineMath math="C_k" /> を、すべての <InlineMath math="j \leq k" /> で最初の <InlineMath math="j" /> 個の座標が <InlineMath math="K_j" /> に入るという筒集合とする。<InlineMath math="A_k \setminus C_k" /> は <InlineMath math="j \leq k" /> についての差の和に含まれるので <InlineMath math="\mu_0(C_k) \geq \delta / 2" /> であり、<InlineMath math="C_k" /> は空でない。</p>
                <p className="mt-2"><InlineMath math="\omega_k \in C_k" /> を選ぶ。各 <InlineMath math="i" /> について <InlineMath math="\omega_k(t_i)" />（<InlineMath math="k \geq i" />）は <InlineMath math="K_i" /> の射影に含まれ有界だから、対角線論法で、すべての <InlineMath math="i" /> で <InlineMath math="\omega_k(t_i)" /> が収束する部分列がとれる。極限を <InlineMath math="x_i" /> とする。<InlineMath math="K_j" /> は閉集合だから <InlineMath math="(x_1, \ldots, x_j) \in K_j \subset B_j" /> である。<InlineMath math="\omega(t_i) = x_i" />、その他の時刻で <InlineMath math="0" /> とおくと、<InlineMath math="\displaystyle \omega \in \bigcap A_j" /> となって矛盾する。</p>
                <p className="mt-2">よって <InlineMath math="\mu_0" /> は前測度で、ホップの拡張定理により測度に拡張できる。一意性は、筒集合の全体が共通部分で閉じていることと、ディンキンの定理（<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、確率空間を自分で用意しなくても、分布の指定だけで議論を始められます。最初の応用は独立な確率変数列です。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (独立な確率変数の族の存在)">
                <p>任意の集合 <InlineMath math="T" /> と <InlineMath math="\mathbb{R}" /> 上の確率測度の族 <InlineMath math="(\nu_t)" /> に対して、独立で <InlineMath math="X_t" /> の分布が <InlineMath math="\nu_t" /> となる確率変数の族が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直積測度の族は一貫性をもつ。定理の測度について、有限個の時刻の結合分布が直積になるので、座標過程は独立で、各分布は <InlineMath math="\nu_t" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス過程</h2>

            <p className="leading-relaxed">有限次元分布を平均と共分散だけで指定できる重要な場合が、ガウス過程です。まず多次元の正規分布を、独立な標準正規分布の1次変換として定義します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (ガウスベクトルとガウス過程)">
                <p><InlineMath math="Z_1, \ldots, Z_m" /> を独立な標準正規分布の変数とする。行列 <InlineMath math="A" /> とベクトル <InlineMath math="b" /> を使って <InlineMath math="AZ + b" /> と同じ分布をもつ確率ベクトルを、<b>ガウスベクトル</b>（正規ベクトル、多次元正規分布に従うベクトル）という。すべての有限次元分布がガウスベクトルの分布である過程を、<b>ガウス過程</b>（Gaussian process）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (相関をもつ2次元の例)">
                <p><InlineMath math="X_1 = Z_1" />、<InlineMath math="X_2 = Z_1 + Z_2" /> とすると <InlineMath math="(X_1, X_2)" /> はガウスベクトルで、平均は <InlineMath math="0" />、<InlineMath math="\mathrm{Var}(X_1) = 1" />、<InlineMath math="\mathrm{Var}(X_2) = 2" />、<InlineMath math="\mathrm{Cov}(X_1, X_2) = 1" /> である。<InlineMath math="X_2 - X_1 = Z_2" /> は <InlineMath math="X_1" /> と独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">ガウスベクトルの分布が平均と共分散で決まることを示すために、多次元の場合にも特性関数が分布を決めることを確認しておきます。</p>

            <ContentBox type="lemma" title="Lemma 1.2-2 (多次元の一意性定理)">
                <p><InlineMath math="\mathbb{R}^n" /> の確率ベクトル <InlineMath math="X, Y" /> がすべての <InlineMath math="\xi \in \mathbb{R}^n" /> で <InlineMath math="E[e^{i \xi \cdot X}] = E[e^{i \xi \cdot Y}]" /> を満たすならば、<InlineMath math="X" /> と <InlineMath math="Y" /> の分布は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> を <InlineMath math="X" /> と独立な、成分が独立な標準正規ベクトルとし、<InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="\varepsilon G" /> の密度は、正規分布の特性関数の公式を使うと、<InlineMath math="e^{-\varepsilon^2 |\xi|^2 / 2} e^{-i \xi \cdot x}" /> の <InlineMath math="\xi" /> についての積分の <InlineMath math="(2\pi)^{-n}" /> 倍で表される。フビニの定理より、<InlineMath math="X + \varepsilon G" /> の密度は</p>
                <BlockMath math="\frac{1}{(2\pi)^n} \int \varphi(\xi) e^{-\varepsilon^2 |\xi|^2 / 2 - i \xi \cdot x} \, d\xi" />
                <p className="mt-2">となる。ここで <InlineMath math="\varphi(\xi) = E[e^{i \xi \cdot X}]" /> である。これは <InlineMath math="\varphi" /> だけで決まる。<InlineMath math="\varepsilon \to 0" /> とすると、有界連続関数 <InlineMath math="f" /> について <InlineMath math="E f(X + \varepsilon G) \to E f(X)" /> だから、<InlineMath math="E f(X) = E f(Y)" /> となる。閉集合の定義関数は有界連続関数の減少列の極限なので、分布が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ガウスベクトル <InlineMath math="AZ + b" /> の特性関数は、平均 <InlineMath math="m = b" /> と共分散行列 <InlineMath math="\Sigma = A A^{\top}" /> を使って <InlineMath math="\exp( i m \cdot \xi - \xi \cdot \Sigma \xi / 2 )" /> となります。したがって分布は <InlineMath math="m" /> と <InlineMath math="\Sigma" /> で決まり、逆に任意の半正定値行列 <InlineMath math="\Sigma" /> は平方根をもつので実現できます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (ガウス過程の存在)">
                <p>関数 <InlineMath math="m : T \to \mathbb{R}" /> と対称な関数 <InlineMath math="C : T \times T \to \mathbb{R}" /> があり、任意の有限個の時刻について行列 <InlineMath math="(C(t_i, t_j))" /> が半正定値であるとする。このとき平均 <InlineMath math="m" />、共分散 <InlineMath math="C" /> のガウス過程が存在し、有限次元分布は一意に定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>時刻の組ごとに、平均ベクトル <InlineMath math="(m(t_i))" /> と共分散行列 <InlineMath math="(C(t_i, t_j))" /> のガウス分布を対応させる。座標の入れ替えや最後の座標の削除は、上の特性関数で対応する成分を入れ替えたり <InlineMath math="0" /> とおいたりすることだから、一貫性が成り立つ。拡張定理を適用する。一意性は多次元の一意性定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件は共分散関数が半正定値であることだけです。次の例は、第3章のブラウン運動の共分散がこの条件を満たすことを示します。</p>

            <ContentBox type="example" title="Example 1.2-3 (最小値の共分散)">
                <p><InlineMath math="T = [0, \infty)" />、<InlineMath math="C(s,t) = \min(s,t)" /> とする。<InlineMath math="\min(s,t)" /> は区間 <InlineMath math="[0,s]" /> と <InlineMath math="[0,t]" /> の定義関数の積の積分だから</p>
                <BlockMath math="\begin{aligned} &\sum_{i,j} a_i a_j C(t_i, t_j) \\ &= \int_0^\infty \Big( \sum_i a_i 1_{[0, t_i]}(u) \Big)^2 du \geq 0 \end{aligned}" />
                <p className="mt-2">となる。よって平均 <InlineMath math="0" />、共分散 <InlineMath math="\min(s,t)" /> のガウス過程が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">反対に、拡張定理が保証するのは有限次元分布だけです。何が保証されないのかも押さえておきます。</p>

            <ContentBox type="remark" title="道の性質は未定">
                <p>拡張定理で得られる確率空間では、「道が連続である」という集合は筒集合から生成される族に属しません。存在は分かっても、道の形については何も言えないのです。これを補うのが次の節の修正定理です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で得た存在定理は、以後のすべての章の出発点になります。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一貫性をもつ有限次元分布族には、対応する確率過程が存在する。</li>
                    <li>証明の鍵は、コンパクト集合による近似と対角線論法である。</li>
                    <li>ガウス過程は平均と半正定値の共分散で定まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
