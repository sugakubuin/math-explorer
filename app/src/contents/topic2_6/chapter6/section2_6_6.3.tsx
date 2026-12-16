import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function ComplexEigenvalues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                実行列の固有値は複素数になることがあります。たとえば <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> の固有値は <InlineMath math="\pm i" /> です。本節では、§4.3 で特性方程式の複素根から実数解を取り出したのと同じ方法を、連立系に適用します。複素固有値に対応する解は、相平面上で回転や渦巻きを描きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素固有値と実数解の取り出し</h2>

            <p>
                複素数の固有値 <InlineMath math="\lambda" /> と複素数を成分とする固有ベクトル <InlineMath math="\boldsymbol{w}" /> について、<InlineMath math="e^{\lambda x}\boldsymbol{w}" /> は複素数値の解になります。実際、Example 4.3-1 より成分ごとに <InlineMath math="(e^{\lambda x})' = \lambda e^{\lambda x}" /> が成り立つので <InlineMath math="(e^{\lambda x}\boldsymbol{w})' = \lambda e^{\lambda x}\boldsymbol{w} = A(e^{\lambda x}\boldsymbol{w})" /> となります。そこから実数の解を取り出すために、次の命題を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (複素解の実部と虚部)">
                <p><InlineMath math="A" /> を <InlineMath math="n \times n" /> 実行列とする。複素数を成分とするベクトル値関数 <InlineMath math="\boldsymbol{z} = \boldsymbol{u} + i\boldsymbol{v}" />（<InlineMath math="\boldsymbol{u}" />、<InlineMath math="\boldsymbol{v}" /> は実ベクトル値）が <InlineMath math="\boldsymbol{z}' = A\boldsymbol{z}" /> をみたすならば、<InlineMath math="\boldsymbol{u}" /> と <InlineMath math="\boldsymbol{v}" /> はそれぞれ <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の実数値の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{z}' = \boldsymbol{u}' + i\boldsymbol{v}'" /> であり、<InlineMath math="A" /> は実行列なので <InlineMath math="A\boldsymbol{z} = A\boldsymbol{u} + iA\boldsymbol{v}" /> で、<InlineMath math="A\boldsymbol{u}" />、<InlineMath math="A\boldsymbol{v}" /> は実ベクトルである。<InlineMath math="\boldsymbol{z}' = A\boldsymbol{z}" /> の各成分の実部と虚部を比較すると、<InlineMath math="\boldsymbol{u}' = A\boldsymbol{u}" /> かつ <InlineMath math="\boldsymbol{v}' = A\boldsymbol{v}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を <InlineMath math="e^{\lambda x}\boldsymbol{w}" /> に当てはめると、共役な固有値の対一つから二つの実数解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (複素固有値に対する実数解)">
                <p><InlineMath math="A" /> を <InlineMath math="n \times n" /> 実行列とし、<InlineMath math="\lambda = \alpha + i\beta" />（<InlineMath math="\alpha, \beta \in \mathbb{R}" />、<InlineMath math="\beta \neq 0" />）を <InlineMath math="A" /> の固有値、<InlineMath math="\boldsymbol{w} = \boldsymbol{p} + i\boldsymbol{q}" />（<InlineMath math="\boldsymbol{p}, \boldsymbol{q} \in \mathbb{R}^n" />）を対応する固有ベクトルとする。このとき</p>
                <BlockMath math="\begin{aligned} \boldsymbol{y}_1 &= e^{\alpha x}(\boldsymbol{p}\cos\beta x - \boldsymbol{q}\sin\beta x), \\ \boldsymbol{y}_2 &= e^{\alpha x}(\boldsymbol{p}\sin\beta x + \boldsymbol{q}\cos\beta x) \end{aligned}" />
                <p className="mt-2">は <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> の一次独立な実数値の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{z} = e^{\lambda x}\boldsymbol{w}" /> は複素数値の解である。展開すると</p>
                <BlockMath math="\begin{aligned} \boldsymbol{z} &= e^{\alpha x}(\cos\beta x + i\sin\beta x)(\boldsymbol{p} + i\boldsymbol{q}) \\ &= e^{\alpha x}(\boldsymbol{p}\cos\beta x - \boldsymbol{q}\sin\beta x) + ie^{\alpha x}(\boldsymbol{p}\sin\beta x + \boldsymbol{q}\cos\beta x) \end{aligned}" />
                <p className="mt-2">であるから、Proposition 6.3-1 より <InlineMath math="\boldsymbol{y}_1 = \operatorname{Re}\boldsymbol{z}" />、<InlineMath math="\boldsymbol{y}_2 = \operatorname{Im}\boldsymbol{z}" /> は実数値の解である。</p>
                <p className="mt-2">一次独立性を示す。<InlineMath math="\boldsymbol{y}_1(0) = \boldsymbol{p}" />、<InlineMath math="\boldsymbol{y}_2(0) = \boldsymbol{q}" /> なので、Theorem 6.1-1 より <InlineMath math="\boldsymbol{p}" />、<InlineMath math="\boldsymbol{q}" /> が一次独立であることを示せばよい。実数 <InlineMath math="a" />、<InlineMath math="b" />（同時には 0 でない）で <InlineMath math="a\boldsymbol{p} + b\boldsymbol{q} = \boldsymbol{0}" /> となったとする。<InlineMath math="b \neq 0" /> なら <InlineMath math="\boldsymbol{q} = -(a/b)\boldsymbol{p}" /> であり、<InlineMath math="\boldsymbol{w} = (1 - ia/b)\boldsymbol{p}" /> となる。<InlineMath math="\boldsymbol{w} \neq \boldsymbol{0}" /> より <InlineMath math="\boldsymbol{p} \neq \boldsymbol{0}" /> であり、<InlineMath math="A\boldsymbol{w} = \lambda\boldsymbol{w}" /> を <InlineMath math="1 - ia/b \neq 0" /> で割ると <InlineMath math="A\boldsymbol{p} = \lambda\boldsymbol{p}" /> となる。左辺は実ベクトルなので <InlineMath math="\lambda\boldsymbol{p}" /> も実ベクトルであり、<InlineMath math="\boldsymbol{p}" /> の0でない成分を見ると <InlineMath math="\lambda" /> は実数になる。これは <InlineMath math="\beta \neq 0" /> に反する。<InlineMath math="b = 0" /> なら <InlineMath math="a \neq 0" /> で <InlineMath math="\boldsymbol{p} = \boldsymbol{0}" />、<InlineMath math="\boldsymbol{w} = i\boldsymbol{q}" /> となり、同様に <InlineMath math="A\boldsymbol{q} = \lambda\boldsymbol{q}" /> から矛盾が導かれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                共役な固有値 <InlineMath math="\bar{\lambda}" /> と固有ベクトル <InlineMath math="\bar{\boldsymbol{w}}" /> からは同じ二つの解（の符号を変えたもの）しか得られないので、共役な対 <InlineMath math="\alpha \pm i\beta" /> に二つの実数解が対応します。最も基本的な回転の例を計算しましょう。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (回転の例)">
                <p><InlineMath math="A = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}" /> の固有多項式は <InlineMath math="\lambda^2 + 4" /> で、固有値は <InlineMath math="\pm 2i" /> である。<InlineMath math="\lambda = 2i" /> について <InlineMath math="(A - 2iI)\boldsymbol{w} = \boldsymbol{0}" /> の第1行 <InlineMath math="-2iw_1 - 2w_2 = 0" /> より <InlineMath math="w_2 = -iw_1" /> であり、<InlineMath math="\boldsymbol{w} = (1, -i)^\top" /> ととれる。<InlineMath math="\boldsymbol{p} = (1, 0)^\top" />、<InlineMath math="\boldsymbol{q} = (0, -1)^\top" /> であるから、Theorem 6.3-1 より</p>
                <BlockMath math="\boldsymbol{y}_1 = \begin{pmatrix} \cos 2x \\ \sin 2x \end{pmatrix}, \quad \boldsymbol{y}_2 = \begin{pmatrix} \sin 2x \\ -\cos 2x \end{pmatrix}" />
                <p className="mt-2">が実数解である。<InlineMath math="\boldsymbol{y}_1" /> を検算すると <InlineMath math="(\cos 2x)' = -2\sin 2x" />、<InlineMath math="(\sin 2x)' = 2\cos 2x" /> であり、<InlineMath math="\boldsymbol{y}' = A\boldsymbol{y}" /> をみたす。どちらの解も <InlineMath math="|\boldsymbol{y}| = 1" /> であり、相平面上で単位円の上を回る。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相平面上の回転と渦巻き</h2>

            <p>
                2次元の場合、複素固有値をもつ行列の典型は、回転と拡大・縮小を組み合わせた行列です。その指数関数を具体的に求めます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (回転型の行列の指数関数)">
                <p><InlineMath math="\alpha, \beta \in \mathbb{R}" /> とし、<InlineMath math="A = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}" /> とする。回転行列を <InlineMath math="R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}" /> とすると</p>
                <BlockMath math="e^{Ax} = e^{\alpha x}R(\beta x)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi(x) = e^{\alpha x}R(\beta x)" /> とおき、<InlineMath math="J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> とする。成分ごとに微分すると</p>
                <BlockMath math="\frac{d}{dx}R(\beta x) = \beta\begin{pmatrix} -\sin\beta x & -\cos\beta x \\ \cos\beta x & -\sin\beta x \end{pmatrix} = \beta JR(\beta x)" />
                <p className="mt-2">である。よって <InlineMath math="\Phi' = \alpha\Phi + \beta J\Phi = (\alpha I + \beta J)\Phi = A\Phi" /> であり、<InlineMath math="\Phi(0) = I" /> である。<InlineMath math="e^{Ax}" /> も同じ方程式と初期値をみたすので（Theorem 6.2-1）、各列を比べると Theorem 3.4-2 の一意性より <InlineMath math="\Phi(x) = e^{Ax}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                回転行列はベクトルの長さを変えないので、解の長さは <InlineMath math="e^{\alpha x}" /> 倍に変化します。<InlineMath math="\alpha < 0" /> の例で、解が原点に巻き込まれる様子を確かめましょう。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (原点に巻き込む渦巻き)">
                <p><InlineMath math="A = \begin{pmatrix} -1 & -2 \\ 2 & -1 \end{pmatrix}" /> は Proposition 6.3-2 で <InlineMath math="\alpha = -1" />、<InlineMath math="\beta = 2" /> とした行列であり、固有値は <InlineMath math="-1 \pm 2i" /> である。解は <InlineMath math="\boldsymbol{y}(x) = e^{-x}R(2x)\boldsymbol{y}(0)" /> であり、回転行列は長さを保つので</p>
                <BlockMath math="|\boldsymbol{y}(x)| = e^{-x}|\boldsymbol{y}(0)|" />
                <p className="mt-2">である。解は角速度 2 で反時計回りに回転しながら、長さが <InlineMath math="e^{-x}" /> に比例して縮み、原点に巻き込まれていく。たとえば <InlineMath math="\boldsymbol{y}(0) = (1, 0)^\top" /> なら <InlineMath math="\boldsymbol{y}(x) = e^{-x}(\cos 2x, \sin 2x)^\top" /> である。</p>

            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<><InlineMath math="A=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}" />（固有値 <InlineMath math="-1\pm 2i" />）の軌道。反時計回りに回りながら、原点に巻きつく。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">一般の行列の場合を調べます。</p>

            <ContentBox type="example" title="Example 6.3-3 (一般の行列の場合)">
                <p><InlineMath math="A = \begin{pmatrix} 1 & -1 \\ 5 & -3 \end{pmatrix}" /> は <InlineMath math="\operatorname{tr}A = -2" />、<InlineMath math="\det A = -3 + 5 = 2" /> なので固有多項式は <InlineMath math="\lambda^2 + 2\lambda + 2" /> であり、固有値は <InlineMath math="-1 \pm i" /> である。<InlineMath math="\lambda = -1 + i" /> について <InlineMath math="(A - \lambda I)\boldsymbol{w} = \boldsymbol{0}" /> の第1行 <InlineMath math="(2 - i)w_1 - w_2 = 0" /> から <InlineMath math="\boldsymbol{w} = (1, 2 - i)^\top" /> ととれ、<InlineMath math="\boldsymbol{p} = (1, 2)^\top" />、<InlineMath math="\boldsymbol{q} = (0, -1)^\top" /> である。Theorem 6.3-1 より</p>
                <BlockMath math="\boldsymbol{y}_1 = e^{-x}\begin{pmatrix} \cos x \\ 2\cos x + \sin x \end{pmatrix}, \quad \boldsymbol{y}_2 = e^{-x}\begin{pmatrix} \sin x \\ 2\sin x - \cos x \end{pmatrix}" />
                <p className="mt-2">が実数解である。<InlineMath math="\boldsymbol{y}_1" /> を検算すると、第1成分の導関数は <InlineMath math="e^{-x}(-\cos x - \sin x)" /> で、<InlineMath math="A\boldsymbol{y}_1" /> の第1成分 <InlineMath math="e^{-x}(\cos x - 2\cos x - \sin x)" /> に一致する。第2成分の導関数は <InlineMath math="e^{-x}(-\cos x - 3\sin x)" /> で、<InlineMath math="A\boldsymbol{y}_1" /> の第2成分 <InlineMath math="e^{-x}(5\cos x - 6\cos x - 3\sin x)" /> に一致する。</p>

            </ContentBox>

            <p>
                Example 6.3-3 の解も、Example 6.3-2 と同じく原点に巻き込む渦巻きですが、軌道は円ではなく楕円をゆがめたような形になります。固有値の実部と虚部の役割をまとめておきます。
            </p>

            <ContentBox type="remark" title="固有値と渦の形">
                <p>複素固有値 <InlineMath math="\alpha \pm i\beta" /> をもつ <InlineMath math="2 \times 2" /> 実行列は、適当な基底（<InlineMath math="\boldsymbol{p}" /> と <InlineMath math="\boldsymbol{q}" />）を選ぶと Proposition 6.3-2 の形に変換されます。したがって相平面上の解は、実部 <InlineMath math="\alpha" /> で決まる速さで拡大（<InlineMath math="\alpha > 0" />）または縮小（<InlineMath math="\alpha < 0" />）しながら、虚部 <InlineMath math="\beta" /> で決まる角速度で回転します。<InlineMath math="\alpha = 0" /> のときは閉じた軌道を描き続けます。この分類は、§7.2 で平衡点の安定性を判定するときの基礎になります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「複素固有値の場合」の内容を、次にまとめます。次の第7章では「安定性の初歩」を学びます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実行列の連立系では、複素数値の解の実部と虚部はそれぞれ実数値の解である（Proposition 6.3-1）。</li>
                    <li>複素固有値 <InlineMath math="\alpha + i\beta" /> と固有ベクトル <InlineMath math="\boldsymbol{p} + i\boldsymbol{q}" /> から、一次独立な実数解 <InlineMath math="e^{\alpha x}(\boldsymbol{p}\cos\beta x - \boldsymbol{q}\sin\beta x)" />、<InlineMath math="e^{\alpha x}(\boldsymbol{p}\sin\beta x + \boldsymbol{q}\cos\beta x)" /> が得られる（Theorem 6.3-1）。</li>
                    <li>回転型の行列については <InlineMath math="e^{Ax} = e^{\alpha x}R(\beta x)" /> である（Proposition 6.3-2）。</li>
                    <li>固有値の実部が渦の拡大・縮小を、虚部が回転の速さを決める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
