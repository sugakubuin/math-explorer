import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpectralTheoremUnbounded() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">非有界な自己共役作用素にも、スペクトル定理が成り立ちます。証明の鍵は、実軸を単位円周に写すメビウス変換を作用素に適用する、ケーリー変換です。非有界な自己共役作用素の問題が、ユニタリ作用素の問題に翻訳されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ケーリー変換</h2>
            <p className="leading-relaxed">関数 <InlineMath math="\varphi(\lambda) = (\lambda - i)/(\lambda + i)" /> は、実軸を単位円周から点 <InlineMath math="1" /> を除いた集合へ1対1に写します。</p>

            <ContentBox type="definition" title="Definition 10.7-1 (ケーリー変換)">
                <p>自己共役作用素 <InlineMath math="T" /> に対し、次の作用素を <InlineMath math="T" /> の<b>ケーリー変換（Cayley transform）</b>という。</p>
                <BlockMath math="U = (T - i)(T + i)^{-1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.7-1 (掛け算作用素の変換)">
                <p>実関数 <InlineMath math="m" /> の掛け算作用素 <InlineMath math="T" /> では、<InlineMath math="U" /> は <InlineMath math="\varphi(m(t))" /> の掛け算である。<InlineMath math="|\varphi(m)| = 1" /> なのでユニタリである。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の場合も、同じ性質が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 10.7-1 (ケーリー変換の性質)">
                <p><InlineMath math="U" /> はユニタリで、<InlineMath math="1" /> は <InlineMath math="U" /> の固有値でない。また</p>
                <BlockMath math="D(T) = \mathrm{Ran}(I - U)" />
                <p>であり、<InlineMath math="x = (I - U)z" /> に対して次が成り立つ。</p>
                <BlockMath math="Tx = i(I + U)z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 10.6-2 より <InlineMath math="T \pm i : D(T) \to H" /> は全単射である。<InlineMath math="\|(T+i)w\|^2 = \|Tw\|^2 + \|w\|^2 = \|(T-i)w\|^2" /> なので、<InlineMath math="U" /> は全射な等長写像、すなわちユニタリである。<InlineMath math="z = (T+i)w" /> とおくと <InlineMath math="Uz = (T-i)w" /> なので</p>
                <BlockMath math="\begin{aligned} (I - U)z &= 2iw, \\ (I + U)z &= 2Tw \end{aligned}" />
                <p>である。第1式より <InlineMath math="(I-U)z = 0" /> なら <InlineMath math="w = 0" />、<InlineMath math="z = 0" /> なので <InlineMath math="1" /> は固有値でなく、値域は <InlineMath math="D(T)" /> である。<InlineMath math="x = 2iw" /> に対し <InlineMath math="Tx = 2iTw = i(I+U)z" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル定理</h2>
            <p className="leading-relaxed"><InlineMath math="U" /> のスペクトル分解を <InlineMath math="\varphi" /> で実軸に引き戻します。<InlineMath math="E" /> を実軸上の射影値測度とし、<InlineMath math="\mu_x(B) = \langle E(B)x,x\rangle" /> とするとき、非有界な <InlineMath math="f" /> の積分は</p>
            <BlockMath math="D = \Bigl\{x \Bigm| \int |f|^2\,d\mu_x < \infty\Bigr\}" />
            <p className="leading-relaxed">を定義域として、打ち切り <InlineMath math="f1_{\{|f|\le n\}}" /> の積分の極限で定めます。有界の場合の等式 <InlineMath math="\|\int g\,dE\,x\|^2 = \int|g|^2d\mu_x" /> から、<InlineMath math="x \in D" /> で極限が存在します。<InlineMath math="f" /> が実数値なら、得られる作用素は対称です。また <InlineMath math="D" /> は、<InlineMath math="\displaystyle \bigcup_n \mathrm{Ran}\,E(\{|f| \le n\})" /> を含むので稠密です。</p>

            <ContentBox type="theorem" title="Theorem 10.7-2 (非有界自己共役作用素のスペクトル定理)">
                <p>自己共役作用素 <InlineMath math="T" /> に対し、実軸上の射影値測度 <InlineMath math="E" /> がただ1つ存在して</p>
                <BlockMath math="T = \int_{\mathbb{R}} \lambda\,dE(\lambda)" />
                <p>となる。定義域は</p>
                <BlockMath math="D(T) = \{x \mid \int\lambda^2\,d\mu_x < \infty\}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の射影値測度を <InlineMath math="F" /> とする（Theorem 10.5-2）。Theorem 10.7-1 より <InlineMath math="1" /> は固有値でないので <InlineMath math="F(\{1\}) = 0" /> である。<InlineMath math="E(B) = F(\varphi(B))" /> は実軸上の射影値測度になる。右辺の作用素を <InlineMath math="S" /> とする。</p>
                <p><InlineMath math="x = (I - U)z \in D(T)" /> に対し、<InlineMath math="x = \int(1 - \varphi)\,dE\,z" /> である。<InlineMath math="|1 - \varphi(\lambda)|^2 = 4/(\lambda^2+1)" /> より</p>
                <BlockMath math="\int\lambda^2\,d\mu_x = \int\frac{4\lambda^2}{\lambda^2+1}\,d\mu_z < \infty" />
                <p>なので <InlineMath math="x \in D(S)" /> である。また <InlineMath math="\lambda(1 - \varphi(\lambda)) = i(1 + \varphi(\lambda))" /> なので <InlineMath math="Sx = i(I+U)z = Tx" /> となる。よって <InlineMath math="T \subset S" /> である。<InlineMath math="S" /> は対称なので <InlineMath math="S \subset S^\ast \subset T^\ast = T" /> となり、<InlineMath math="T = S" /> である。</p>
                <p>一意性を示す。<InlineMath math="E'" /> も条件を満たせば、<InlineMath math="(\lambda - i)/(\lambda+i)" /> の積分は <InlineMath math="U" /> になる。ユニタリ作用素の射影値測度は一意なので、<InlineMath math="E' = E" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これにより、有界ボレル関数 <InlineMath math="f" /> に対して <InlineMath math="f(T) = \int f\,dE" /> が定義できます。とくに <InlineMath math="e^{itT}" /> はすべての <InlineMath math="t" /> でユニタリ作用素です。</p>

            <ContentBox type="example" title="Example 10.7-2 (指数関数)">
                <p><InlineMath math="e^{itT} = \int e^{it\lambda}dE(\lambda)" /> は <InlineMath math="e^{i(t+s)T} = e^{itT}e^{isT}" /> を満たし、有界収束定理より <InlineMath math="t \mapsto e^{itT}x" /> は連続である。第12章のストーンの定理は、この逆を述べる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">運動量作用素</h2>
            <p className="leading-relaxed">微分作用素の代表例を、直交展開で対角化します。</p>

            <ContentBox type="example" title="Example 10.7-3 (周期境界条件の運動量作用素)">
                <p><InlineMath math="L^2(0,2\pi)" /> で <InlineMath math="Pu = -iu'" />、<InlineMath math="D(P) = \{u \in H^1 \mid u(0) = u(2\pi)\}" /> とし、<InlineMath math="e_n = e^{int}/\sqrt{2\pi}" />、<InlineMath math="c_n = \langle u, e_n\rangle" /> とする。部分積分により <InlineMath math="\langle Pu, e_n\rangle = n c_n" /> なので、<InlineMath math="u \in D(P)" /> ならば <InlineMath math="\sum n^2|c_n|^2 < \infty" /> である。逆にこの和が有限ならば、<InlineMath math="v = \sum i n c_n e_n" /> の原始関数は周期的で、<InlineMath math="u" /> との差は定数になるので、<InlineMath math="u \in D(P)" /> である。</p>
                <p>したがって <InlineMath math="P" /> は、ユニタリ変換 <InlineMath math="u \mapsto (c_n)" />（Theorem 7.4-3）で <InlineMath math="\ell^2(\mathbb{Z})" /> の <InlineMath math="n" /> の掛け算作用素に移る。よって自己共役で、<InlineMath math="\sigma(P) = \mathbb{Z}" /> はすべて固有値である。</p>
            </ContentBox>
            <p className="leading-relaxed">関数計算を使うと、方程式の解が簡潔に書けます。</p>

            <ContentBox type="example" title="Example 10.7-4 (ディリクレ・ラプラシアンと熱)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="Tu = -u''" />、<InlineMath math="D(T) = \{u \in H^2 \mid u(0) = u(1) = 0\}" /> とし、<InlineMath math="e_n = \sqrt2 \sin n\pi x" /> とする（完全性は Theorem 9.7-3）。部分積分を2回行うと <InlineMath math="\langle Tu, e_n\rangle = n^2\pi^2\langle u, e_n\rangle" /> である。逆に <InlineMath math="\sum n^4|\langle u, e_n\rangle|^2 < \infty" /> ならば、<InlineMath math="f = \sum n^2\pi^2 \langle u, e_n\rangle e_n" /> に対し <InlineMath math="-v'' = f" />、<InlineMath math="v(0) = v(1) = 0" /> を満たす <InlineMath math="v \in H^2" /> が2回の積分で作れて、<InlineMath math="v = u" /> となる。</p>
                <p>よって <InlineMath math="T" /> は <InlineMath math="n^2\pi^2" /> の掛け算作用素にユニタリ同値で、自己共役であり、次が成り立つ。</p>
                <BlockMath math="e^{-tT}u = \sum_{n=1}^\infty e^{-n^2\pi^2 t}\langle u, e_n\rangle e_n" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="フォン・ノイマンの業績">
                <p>非有界作用素のスペクトル定理は、フォン・ノイマンが1929年ごろに、ストーンがほぼ同時期に確立しました。ハイゼンベルクの交換関係 <InlineMath math="PQ - QP = -iI" /> を満たす作用素の少なくとも一方は非有界でなければならないため、量子力学の数学的基礎づけには非有界作用素の理論が不可欠だったのです。なお直線上の運動量やラプラシアンは、フーリエ変換（フーリエ解析）で掛け算作用素になり、スペクトルは連続になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自己共役作用素のケーリー変換は、<InlineMath math="1" /> を固有値にもたないユニタリ作用素である（Theorem 10.7-1）。</li>
                    <li>自己共役作用素は <InlineMath math="T = \int\lambda\,dE(\lambda)" /> とただ1通りに表される（Theorem 10.7-2）。</li>
                    <li>区間の運動量やディリクレ・ラプラシアンは、直交展開で掛け算作用素になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
