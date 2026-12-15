import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompleteStatistics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">十分統計量が分かると、不偏推定量を機械的に改良できます。どんな不偏推定量でも、十分統計量の値を条件にした平均に置きかえると、分散が減るか変わらないかのどちらかになります。残る問題は、改良の結果が出発点によって違わないかです。</p>

            <p className="leading-relaxed">ここで完備性という性質が働きます。十分統計量が完備ならば、その関数である不偏推定量は1つしかありません。改良の行き着く先が一意に定まり、それが最良の不偏推定量になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラオ＝ブラックウェルの定理</h2>

            <ContentBox type="theorem" title="Theorem 2.6-1 (ラオ＝ブラックウェルの定理)">
                <p><InlineMath math="T" /> を十分統計量、<InlineMath math="W" /> を分散が有限な <InlineMath math="g(\theta)" /> の不偏推定量とする。<InlineMath math="\varphi(T) = E_\theta [W \mid T]" /> は <InlineMath math="\theta" /> によらずに選べて不偏であり、次が成り立つ。</p>
                <BlockMath math="V_\theta(\varphi(T)) \leq V_\theta(W)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義の <InlineMath math="q_A" /> は指示関数の条件付き期待値で、線形性と単調収束により可積分な <InlineMath math="W" /> についても <InlineMath math="\theta" /> によらない <InlineMath math="\varphi" /> がとれる。塔の性質より <InlineMath math="E_\theta \varphi(T) = g(\theta)" /> である。条件付き期待値は2乗平均の意味の直交射影だから（3-7 確率論I の Theorem 5.3-4）、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} E_\theta (W - g)^2 &= E_\theta (W - \varphi(T))^2 \\ &\quad + E_\theta (\varphi(T) - g)^2 \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">改良後の推定量が <InlineMath math="\theta" /> を含まないことが大切です。十分でない統計量で条件づけると、式の中に未知の <InlineMath math="\theta" /> が残り、推定量にならないことがあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備性とレーマン＝シェッフェの定理</h2>

            <ContentBox type="definition" title="Definition 2.6-1 (完備統計量)">
                <p>統計量 <InlineMath math="T" /> が<b>完備</b>（complete）であるとは、可測関数 <InlineMath math="f" /> がすべての <InlineMath math="\theta" /> で <InlineMath math="E_\theta f(T) = 0" /> を満たすならば、すべての <InlineMath math="\theta" /> で <InlineMath math="P_\theta(f(T) = 0) = 1" /> となることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 (二項分布)">
                <p><InlineMath math="T" /> が二項分布 <InlineMath math="(n, p)" /> に従い、<InlineMath math="p" /> が <InlineMath math="(0,1)" /> を動くとする。<InlineMath math="E_p f(T) = 0" /> を <InlineMath math="(1-p)^n" /> で割ると、<InlineMath math="p/(1-p)" /> の多項式が恒等的に <InlineMath math="0" /> になる。係数はすべて <InlineMath math="0" /> だから <InlineMath math="f = 0" /> で、<InlineMath math="T" /> は完備である。</p>
            </ContentBox>

            <p className="leading-relaxed">完備性があると、改良の結果が出発点の不偏推定量によらないことを示せます。</p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (レーマン＝シェッフェの定理)">
                <p><InlineMath math="T" /> が完備十分統計量で、<InlineMath math="\varphi(T)" /> が <InlineMath math="g(\theta)" /> の分散有限な不偏推定量ならば、<InlineMath math="\varphi(T)" /> はすべての不偏推定量の中で、すべての <InlineMath math="\theta" /> で分散を最小にする。そのような推定量は確率 <InlineMath math="1" /> の意味で一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の不偏推定量 <InlineMath math="W" /> を前の定理で改良した <InlineMath math="\psi(T)" /> は、<InlineMath math="E_\theta (\psi - \varphi)(T) = 0" /> を満たす。完備性より <InlineMath math="\psi(T) = \varphi(T)" /> だから、<InlineMath math="V_\theta(\varphi(T)) \leq V_\theta(W)" /> である。最小の分散をもつ <InlineMath math="W" /> では前の定理の分解の第1項が <InlineMath math="0" /> になり、<InlineMath math="W = \varphi(T)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この推定量を<b>一様最小分散不偏推定量</b>（UMVU 推定量、UMVUE）といいます。では、どんなときに完備性が成り立つのでしょうか。指数型分布族では、次の補題を使って確かめられます。</p>

            <ContentBox type="lemma" title="Lemma 2.6-1 (モーメント母関数の一意性)">
                <p><InlineMath math="\mathbb{R}^k" /> に値をとる <InlineMath math="Y, Y'" /> が、原点の近くの <InlineMath math="u" /> で有限な <InlineMath math="E e^{u^\top Y} = E e^{u^\top Y'}" /> を満たすならば、同じ分布に従う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in \mathbb{R}^k" /> を固定し、<InlineMath math="U = a^\top Y" />、<InlineMath math="U' = a^\top Y'" /> とする。ある <InlineMath math="r > 0" /> で <InlineMath math="E e^{r |U|}" /> と <InlineMath math="E e^{r |U'|}" /> は有限で、<InlineMath math="|s| \leq r" /> のモーメント母関数は一致する。よってモーメントもすべて一致する。</p>
                <p className="mt-2">特性関数は、任意の点 <InlineMath math="t_0" /> のまわりで次のように展開できる。</p>
                <BlockMath math="E e^{i (t_0 + s) U} = \sum_{m=0}^\infty \frac{(is)^m}{m!} E [U^m e^{i t_0 U}]" />
                <p className="mt-2"><InlineMath math="t_0 = 0" /> の展開から、2つの特性関数は <InlineMath math="|s| < r" /> で一致する。ある区間で一致すれば、その内部の点では係数（導関数）も一致するので、展開により区間は幅 <InlineMath math="r/2" /> ずつ広げられる。よって全体で一致し、<InlineMath math="a^\top Y" /> と <InlineMath math="a^\top Y'" /> の特性関数は等しい。<InlineMath math="a" /> は任意だから、Theorem 1.3-1 より分布は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、指数型分布族の完備性は、像の測度の正と負の部分を比べる議論になります。</p>

            <ContentBox type="theorem" title="Theorem 2.6-3 (指数型分布族の完備性)">
                <p>指数型分布族で、パラメータの動く範囲が <InlineMath math="\mathbb{R}^k" /> の空でない開集合を含み、それが自然パラメータ空間の内部にあるならば、<InlineMath math="T" /> は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \, d\nu" /> の <InlineMath math="T" /> による像測度を <InlineMath math="\mu" /> とする。開集合の点 <InlineMath math="\eta_0" /> と小さい <InlineMath math="u" /> について、仮定は次の等式を与える。</p>
                <BlockMath math="\int f^+(t) e^{(\eta_0 + u)^\top t} d\mu = \int f^-(t) e^{(\eta_0 + u)^\top t} d\mu" />
                <p className="mt-2"><InlineMath math="u = 0" /> の値を <InlineMath math="M" /> とする。<InlineMath math="M = 0" /> ならば <InlineMath math="f = 0" /> が <InlineMath math="\mu" /> についてほとんど至るところ成り立つ。<InlineMath math="M > 0" /> ならば <InlineMath math="f^{\pm} e^{\eta_0^\top t} d\mu / M" /> は確率分布で、補題より一致する。よって <InlineMath math="f^+ = f^-" /> となり <InlineMath math="f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完備性が確かめられると、不偏推定量を1つ見つけて条件付き期待値をとるだけで、最良の推定量が得られます。</p>

            <ContentBox type="example" title="Example 2.6-2 (ポアソン分布で0が出る確率)">
                <p>ポアソン標本で <InlineMath math="g(\lambda) = e^{-\lambda}" /> を推定する。<InlineMath math="W" /> を <InlineMath math="X_1 = 0" /> の指示関数とし、<InlineMath math="\displaystyle T = \sum X_i" /> とする。<InlineMath math="T = t" /> のもとで <InlineMath math="X_1" /> は二項分布 <InlineMath math="(t, 1/n)" /> に従うので、次が UMVU 推定量である。</p>
                <BlockMath math="\varphi(T) = \left( 1 - \frac{1}{n} \right)^T" />
            </ContentBox>

            <p className="leading-relaxed">正規分布では <InlineMath math="(\bar{X}, S^2)" /> が完備十分なので、<InlineMath math="\bar{X}" /> と <InlineMath math="S^2" /> は最良の不偏推定量です。一様分布の最大値も、直接の積分の議論で完備であることが示せます。</p>

            <p className="leading-relaxed">次の定理は、完備十分統計量と、分布がパラメータによらない量との独立性を述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.6-4 (バスの定理)">
                <p><InlineMath math="T" /> が完備十分統計量で、統計量 <InlineMath math="U" /> の分布が <InlineMath math="\theta" /> によらないならば、すべての <InlineMath math="\theta" /> で <InlineMath math="T" /> と <InlineMath math="U" /> は独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可測集合 <InlineMath math="B" /> をとる。十分性より <InlineMath math="P_\theta(U \in B \mid T) = q(T)" /> は <InlineMath math="\theta" /> によらない。<InlineMath math="c = P_\theta(U \in B)" /> も定数で、<InlineMath math="E_\theta [q(T) - c] = 0" /> である。完備性より <InlineMath math="q(T) = c" /> となり、独立性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分散を固定して平均を動かす正規モデルでは、<InlineMath math="\bar{X}" /> が完備十分で、<InlineMath math="S^2" /> の分布は平均によりません。定理から、第1章で示した両者の独立性が改めて得られます。</p>

            <ContentBox type="remark" title="不偏性へのこだわり">
                <p>レーマン＝シェッフェの定理は、不偏推定量の中での最良を述べます。偏りを許せば、平均二乗誤差がさらに小さい推定量が存在し得ます。第4章では、不偏性を外して推定量を比べる枠組みを扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の章では、尤度を使った一般的な推定法を調べます。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>十分統計量で条件づけると、不偏推定量の分散は増えない。</li>
                    <li>完備十分統計量の関数である不偏推定量は、分散を一様に最小にする。</li>
                    <li>開集合を動くパラメータをもつ指数型分布族では、統計量は完備である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
