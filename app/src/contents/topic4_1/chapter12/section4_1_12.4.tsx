import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StoneTheoremCauchyProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">時間を逆向きにもたどれて、ノルムが保存される時間発展がユニタリ群です。ストーンの定理は、その生成元が自己共役作用素の <InlineMath math="i" /> 倍であることを述べます。最後に、半群の理論を抽象コーシー問題としてまとめ、熱方程式とシュレーディンガー方程式に適用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ストーンの定理</h2>
            <p className="leading-relaxed">まず対象を定義します。</p>

            <ContentBox type="definition" title="Definition 12.4-1 (強連続ユニタリ群)">
                <p>ヒルベルト空間 <InlineMath math="H" /> のユニタリ作用素の族 <InlineMath math="U(t)" />（<InlineMath math="t \in \mathbb{R}" />）が、</p>
                <BlockMath math="U(t+s) = U(t)U(s)" />
                <p>を満たし、各 <InlineMath math="x" /> で <InlineMath math="t \mapsto U(t)x" /> が連続であるとき、<b>強連続ユニタリ群（strongly continuous unitary group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-1 (平行移動群)">
                <p>周期 <InlineMath math="2\pi" /> の関数とみた <InlineMath math="L^2(0,2\pi)" /> の <InlineMath math="(U(t)f)(x) = f(x+t)" /> は強連続ユニタリ群である。生成元は <InlineMath math="d/dx = iP" />（<InlineMath math="P" /> は Example 10.7-3 の運動量作用素）である。</p>
            </ContentBox>
            <p className="leading-relaxed">強連続ユニタリ群は、自己共役作用素の指数関数にほかなりません。</p>

            <ContentBox type="theorem" title="Theorem 12.4-1 (ストーンの定理)">
                <p><InlineMath math="K" /> が自己共役ならば <InlineMath math="U(t) = e^{itK}" /> は強連続ユニタリ群である。逆に任意の強連続ユニタリ群 <InlineMath math="U" /> に対し、<InlineMath math="U(t) = e^{itK}" /> となる自己共役作用素 <InlineMath math="K" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は Example 10.7-2 による。このとき <InlineMath math="x \in D(K)" /> に対し</p>
                <BlockMath math="\begin{aligned} &\Bigl\|\frac{e^{itK}x - x}{t} - iKx\Bigr\|^2 \\ &\quad = \int\Bigl|\frac{e^{it\lambda} - 1}{t} - i\lambda\Bigr|^2 d\mu_x \end{aligned}" />
                <p>で、被積分関数は <InlineMath math="4\lambda^2" /> 以下で <InlineMath math="0" /> に収束する。よって半群の生成作用素は <InlineMath math="iK" /> の拡張である。</p>
                <p>逆に <InlineMath math="U" /> が与えられたとし、<InlineMath math="t \ge 0" /> の半群の生成作用素を <InlineMath math="B" /> とする。<InlineMath math="U(-t) = U(t)^\ast" /> の生成作用素は <InlineMath math="-B" /> である。<InlineMath math="x, y \in D(B)" /> に対し</p>
                <BlockMath math="\begin{aligned} \langle Bx, y\rangle &= \lim\Bigl\langle x, \frac{U(-t)y - y}{t}\Bigr\rangle \\ &= -\langle x, By\rangle \end{aligned}" />
                <p>なので <InlineMath math="K = -iB" /> は対称で、<InlineMath math="D(K)" /> は稠密である。<InlineMath math="B" /> と <InlineMath math="-B" /> はともに縮小半群を生成するので、<InlineMath math="1 \mp B" /> は全射である。<InlineMath math="K \pm i = -i(B \mp 1)" /> より <InlineMath math="\mathrm{Ran}(K \pm i) = H" /> となり、Theorem 10.6-2 から <InlineMath math="K" /> は自己共役である。</p>
                <p><InlineMath math="e^{itK}" /> の生成作用素 <InlineMath math="B'" /> は前半より <InlineMath math="iK = B" /> の拡張である。<InlineMath math="1 - B" /> は全射、<InlineMath math="1 - B'" /> は単射なので <InlineMath math="B' = B" /> である。Theorem 12.1-2 (3) より <InlineMath math="U(t) = e^{itK}" /> である（<InlineMath math="t < 0" /> は随伴をとる）。一意性は <InlineMath math="K = -iB" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">抽象コーシー問題</h2>
            <p className="leading-relaxed">半群の理論を、微分方程式の言葉で述べ直します。半群は、初期値 <InlineMath math="x" /> を時刻 <InlineMath math="t" /> の状態 <InlineMath math="T(t)x" /> に送る操作でした。これを、生成作用素 <InlineMath math="A" /> を係数にもつ微分方程式の解として読み直します。</p>

            <ContentBox type="definition" title="Definition 12.4-2 (抽象コーシー問題)">
                <p>バナッハ空間の作用素 <InlineMath math="A" /> と <InlineMath math="x \in X" /> に対し</p>
                <BlockMath math="u'(t) = Au(t), \quad u(0) = x" />
                <p>を<b>抽象コーシー問題（abstract Cauchy problem）</b>という。<InlineMath math="u \in C^1([0,\infty), X)" /> で、<InlineMath math="u(t) \in D(A)" /> として方程式を満たすものを古典解という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-2 (有限次元)">
                <p><InlineMath math="X = \mathbb{C}^n" /> で <InlineMath math="A" /> が行列ならば、解は <InlineMath math="u(t) = e^{tA}x" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">生成作用素に対しては、問題は適切に解けます。</p>

            <ContentBox type="theorem" title="Theorem 12.4-2 (解の存在と一意性)">
                <p><InlineMath math="A" /> が <InlineMath math="C_0" />半群 <InlineMath math="T" /> を生成し、<InlineMath math="x \in D(A)" /> ならば、抽象コーシー問題の古典解はただ1つで</p>
                <BlockMath math="u(t) = T(t)x" />
                <p>である。解は初期値に連続に依存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(t)x" /> が古典解であることは Theorem 12.1-2 (1) と <InlineMath math="T(t)Ax" /> の連続性による。<InlineMath math="v" /> も古典解とする。<InlineMath math="s \mapsto T(t-s)v(s)" /> の導関数は <InlineMath math="-T(t-s)Av(s) + T(t-s)v'(s) = 0" /> なので、<InlineMath math="v(t) = T(t)x" /> である。連続依存性は <InlineMath math="\|T(t)x - T(t)y\| \le Me^{\omega t}\|x - y\|" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="x \notin D(A)" /> の場合も、<InlineMath math="T(t)x" /> は一般化された解（<b>軟解（mild solution）</b>）とみなします。外力項があるときは、次のデュアメルの公式を使います。</p>

            <ContentBox type="example" title="Example 12.4-3 (非斉次問題)">
                <p><InlineMath math="u' = Au + f" />、<InlineMath math="u(0) = x" /> の軟解は</p>
                <BlockMath math="u(t) = T(t)x + \int_0^t T(t-s)f(s)\,ds" />
                <p>である。行列の場合の定数変化法と同じ形である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">熱方程式とシュレーディンガー方程式</h2>
            <p className="leading-relaxed">2つの基本的な方程式を比べます。どちらも同じラプラシアンを使いますが、熱方程式は時間とともに高い周波数の成分を減衰させます。一方、シュレーディンガー方程式は、ノルムを保ったまま、各成分の位相だけを回します。</p>

            <ContentBox type="example" title="Example 12.4-4 (熱方程式)">
                <p><InlineMath math="L^2(0,1)" /> のディリクレ・ラプラシアン <InlineMath math="A" /> は熱半群を生成する（Example 12.2-2）。固有展開により</p>
                <BlockMath math="T(t)f = \sum_{n=1}^\infty e^{-n^2\pi^2 t}\langle f, e_n\rangle e_n" />
                <p>（<InlineMath math="e_n = \sqrt2\sin n\pi x" />）で、<InlineMath math="\|T(t)\| = e^{-\pi^2t}" /> である。時間を逆にたどることはできない。</p>
            </ContentBox>
            <p className="leading-relaxed">同じラプラシアンに <InlineMath math="i" /> を掛けると、性質は一変します。</p>

            <ContentBox type="example" title="Example 12.4-5 (シュレーディンガー方程式)">
                <p><InlineMath math="i u_t = Ku" />（<InlineMath math="K" /> は自己共役）の解は <InlineMath math="u(t) = e^{-itK}x" /> である。ストーンの定理より時間は両方向に進められ、<InlineMath math="\|u(t)\| = \|x\|" /> が保たれる。<InlineMath math="K" /> が Example 10.7-4 のディリクレ・ラプラシアンならば、次のように書ける。</p>
                <BlockMath math="u(t) = \sum_{n=1}^\infty e^{-in^2\pi^2 t}\langle x, e_n\rangle e_n" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="波動方程式">
                <p>2階の方程式 <InlineMath math="u_{tt} = \Delta u" /> は、<InlineMath math="(u, u_t)" /> を未知数にすると1階の系になります。エネルギー <InlineMath math="\int(|\nabla u|^2 + |u_t|^2)" /> をノルムの2乗とするヒルベルト空間を選ぶと、生成元は歪自己共役になり、ストーンの定理からエネルギー保存がわかります。空間の選び方が、方程式の物理を反映します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§12.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強連続ユニタリ群は <InlineMath math="e^{itK}" />（<InlineMath math="K" /> は自己共役）の形に限る（Theorem 12.4-1）。</li>
                    <li>生成作用素に対する抽象コーシー問題は、<InlineMath math="u(t) = T(t)x" /> がただ1つの解である（Theorem 12.4-2）。</li>
                    <li>熱方程式は減衰する半群、シュレーディンガー方程式はユニタリ群で解かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
