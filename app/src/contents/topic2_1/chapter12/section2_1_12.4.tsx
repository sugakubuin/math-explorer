import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SylvesterLawOfInertia() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、二次形式は直交行列による変数変換によって標準形（<InlineMath math="\lambda_1 y_1^2 + \dots + \lambda_n y_n^2" />）へと変換できることを学びました。<br />
                しかし、もし「直交行列」という厳しい縛り（回転や反転のみ）を外して、もっと自由な「正則行列（拡大縮小・せん断など何でもあり）」による変数変換を許したとしたら、標準形はどうなってしまうのでしょうか？<br />
                本章の最後にして二次形式理論のハイライト、<strong>「シルベスターの慣性法則（Sylvester's Law of Inertia）」</strong>がその答えを与えてくれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号数（Signature）の定義</h2>

            <p>
                自由な変数変換を行うと、係数 <InlineMath math="\lambda_i" /> の「大きさ（絶対値）」はどんどん変わってしまいます。しかし、どう変換しても「絶対に変わらないもの」があります。それが係数の「正・負の個数」です。
            </p>



            <ContentBox type="definition" title="Definition 12.4-1 （符号数）">
                <p>実対称行列 <InlineMath math="A" />（あるいは対応する二次形式）の正の固有値の個数を <InlineMath math="p" />、負の固有値の個数を <InlineMath math="n_-" />、零である固有値の個数を <InlineMath math="z" /> とし（重複度を込めて数える。<InlineMath math="p+n_-+z=n" />）、これらの組 <InlineMath math="(p,n_-,z)" /> を<b>符号数（Signature）</b>と呼ぶ。<InlineMath math="p" /> を正符号数、<InlineMath math="n_-" /> を負符号数ともいい、差 <InlineMath math="p-n_-" /> を符号数と呼ぶ流儀もある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-1 （符号数の計算）">
                <p><InlineMath math="q=x^2+y^2-z^2" /> の対称行列は <InlineMath math="\mathrm{diag}(1,1,-1)" /> であり、固有値は <InlineMath math="1,\ 1,\ -1" /> であるから <InlineMath math="(p,n_-,z)=(2,1,0)" /> である。<InlineMath math="q=2xy" /> の対称行列は <InlineMath math="\begin{pmatrix}0&1\\1&0\end{pmatrix}" /> で、固有値は <InlineMath math="\lambda^2-1=0" /> より <InlineMath math="\pm 1" /> であるから <InlineMath math="(p,n_-,z)=(1,1,0)" /> である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シルベスターの慣性法則</h2>

            <p>
                「どんなに変数変換を頑張っても、正の項・負の項の数だけは変わらない」というのが、慣性法則です。
            </p>



            <ContentBox type="theorem" title="Theorem 12.4-1 （シルベスターの慣性法則 / Sylvester's Law of Inertia）">
                <p><InlineMath math="q(\boldsymbol{x})=\boldsymbol{x}^TA\boldsymbol{x}" /> を実対称行列 <InlineMath math="A" /> の二次形式とし、<InlineMath math="A" /> の符号数を <InlineMath math="(p,n_-,z)" /> とする。正則な変数変換 <InlineMath math="\boldsymbol{x}=P\boldsymbol{y}" /> により <InlineMath math="q=c_1y_1^2+\dots+c_ny_n^2" /> の形にしたとき、係数 <InlineMath math="c_i" /> のうち正のものは <InlineMath math="p" /> 個、負のものは <InlineMath math="n_-" /> 個、零のものは <InlineMath math="z" /> 個である。すなわち、標準形の正・負・零の係数の個数は変数変換の取り方によらず一定である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                符号数が変数変換の取り方によらないことを、正の係数の個数が一定であることに帰着して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>まず、任意の二つの標準形について正の係数の個数が等しいことを示す。<InlineMath math="\boldsymbol{x}=P\boldsymbol{y}" /> により <InlineMath math="q=\sum c_iy_i^2" />、<InlineMath math="\boldsymbol{x}=P'\boldsymbol{z}" /> により <InlineMath math="q=\sum d_iz_i^2" /> と表され、正の係数がそれぞれ <InlineMath math="p_1" /> 個、<InlineMath math="p_2" /> 個であるとする。変数の番号を付け替えて、正の係数が先頭に並ぶとしてよい。<InlineMath math="p_1>p_2" /> と仮定して矛盾を導く。</p>
                <p className="mt-2"><InlineMath math="V=\{P\boldsymbol{y}\mid y_{p_1+1}=\dots=y_n=0\}" /> とおくと、<InlineMath math="P" /> は正則であるから <InlineMath math="\dim V=p_1" /> であり、<InlineMath math="V" /> の非零ベクトルでは <InlineMath math="\displaystyle q=\sum_{i\leq p_1}c_iy_i^2>0" /> である。<InlineMath math="W=\{P'\boldsymbol{z}\mid z_1=\dots=z_{p_2}=0\}" /> とおくと <InlineMath math="\dim W=n-p_2" /> であり、<InlineMath math="W" /> のベクトルでは <InlineMath math="\displaystyle q=\sum_{j>p_2}d_jz_j^2\leq 0" /> である（<InlineMath math="j>p_2" /> の係数 <InlineMath math="d_j" /> は正でない）。次元定理（Theorem 1.5-1）により</p>
                <BlockMath math="\begin{aligned} \dim(V\cap W) &= \dim V+\dim W-\dim(V+W) \\ &\geq p_1+(n-p_2)-n = p_1-p_2 > 0 \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="V\cap W" /> に非零ベクトル <InlineMath math="\boldsymbol{v}" /> が存在する。<InlineMath math="\boldsymbol{v}\in V" /> より <InlineMath math="q(\boldsymbol{v})>0" />、<InlineMath math="\boldsymbol{v}\in W" /> より <InlineMath math="q(\boldsymbol{v})\leq 0" /> となり矛盾する。よって <InlineMath math="p_1\leq p_2" /> であり、役割を入れ替えて <InlineMath math="p_2\leq p_1" /> を得る。すなわち <InlineMath math="p_1=p_2" /> である。</p>
                <p className="mt-2">負の係数の個数については、<InlineMath math="-q" /> の標準形（係数 <InlineMath math="-c_i" />）に同じ結論を適用すればよい。零の係数の個数は <InlineMath math="n" /> から正と負の個数を引いたものとして定まる。最後に、Theorem 12.3-1 の直交変換による標準形の係数は <InlineMath math="A" /> の固有値であるから、そこでの正・負・零の個数は <InlineMath math="(p,n_-,z)" /> であり、これが任意の標準形の個数と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                異なる変換で標準形を比べ、符号数が同じになることを確かめましょう。
            </p>


            <ContentBox type="example" title="Example 12.4-2 （異なる標準形の比較）">
                <p><InlineMath math="q=x^2+4xy+y^2" /> を二通りに標準化する。固有値（<InlineMath math="3,\ -1" />）による標準形は <InlineMath math="3u^2-v^2" /> である。平方完成によると <InlineMath math="q=(x+2y)^2-3y^2" /> であり、<InlineMath math="s=x+2y" />、<InlineMath math="t=y" /> とおく変換は正則で、標準形は <InlineMath math="s^2-3t^2" /> となる。係数 <InlineMath math="3,-1" /> と <InlineMath math="1,-3" /> は異なるが、どちらも正が1個、負が1個で、符号数 <InlineMath math="(1,1,0)" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                符号数がわかると、定値性の分類が直ちにできます。
            </p>


            <ContentBox type="proposition" title="Proposition 12.4-1 （符号数による定値性の分類）">
                <p><InlineMath math="n\times n" /> 実対称行列 <InlineMath math="A" /> の符号数を <InlineMath math="(p,n_-,z)" /> とする。このとき、<InlineMath math="A" /> が正定値 <InlineMath math="\iff" /> <InlineMath math="p=n" />、半正定値 <InlineMath math="\iff" /> <InlineMath math="n_-=0" />、不定 <InlineMath math="\iff" /> <InlineMath math="p\geq 1" /> かつ <InlineMath math="n_-\geq 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正定値などの定値性は、固有値の符号の個数の言葉で言い換えられます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>Theorem 12.2-1 により、正定値はすべての固有値が正であること、すなわち <InlineMath math="p=n" /> と同値である。半正定値はすべての固有値が非負であること、すなわち負の固有値が存在しない <InlineMath math="n_-=0" /> と同値である。不定は正の固有値と負の固有値がともに存在すること、すなわち <InlineMath math="p\geq 1" /> かつ <InlineMath math="n_-\geq 1" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                符号数で定値性を判定する例を、見てみましょう。
            </p>


            <ContentBox type="example" title="Example 12.4-3 （符号数による判定）">
                <p>Example 12.4-1 の <InlineMath math="q=x^2+y^2-z^2" /> は <InlineMath math="(p,n_-,z)=(2,1,0)" /> で、<InlineMath math="p=2\geq 1" /> かつ <InlineMath math="n_-=1\geq 1" /> であるから不定である。実際、<InlineMath math="q(1,0,0)=1>0" />、<InlineMath math="q(0,0,1)=-1<0" /> と正負の値をとる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                慣性法則の名前の由来と意味を補足します。
            </p>

            <ContentBox type="remark" title="慣性法則の幾何学的・物理的意味">
                <p>
                    この法則が「慣性（Inertia）」と呼ばれるのはなぜでしょうか。<br />
                    物理学（特に解析力学や相対性理論）において、空間の性質（計量）は二次形式で記述されます。<br />
                    例えば特殊相対性理論における時空の距離（線素）は <InlineMath math="ds^2 = c^2 dt^2 - dx^2 - dy^2 - dz^2" /> という二次形式（符号数 <InlineMath math="(1, 3)" /> または <InlineMath math="(+ - - -)" />）で与えられます。
                </p>
                <p>
                    シルベスターの慣性法則は、<strong>「どんなに観測者の座標系（視点）を自由に変えようとも、この『時間方向が1つ（+）、空間方向が3つ（-）』という宇宙の根本的な構造（符号数）だけは決して変わらない」</strong>という、極めて深い自然界の真理を数学的に保証しているのです。視点を変えても「お椀型」の関数が突然「鞍型」に変わったりすることはあり得ない、という「慣性力（動きにくさ・不変性）」を象徴するネーミングです。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                ここまでで、この節では「シルベスターの慣性法則」について見てきました。最後に、要点をまとめておきます。次の第13章では「スペクトル分解」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次形式の標準形における正の係数の数を<strong>正符号数</strong>、負の係数の数を<strong>負符号数</strong>と呼ぶ（Definition 12.4-1）。</li>
                    <li>どんなに異なる正則行列を用いて変数変換・標準化を行ったとしても、この<strong>正・負・ゼロの係数の個数（符号数）だけは絶対に変わらない</strong>（Theorem 12.4-1：シルベスターの慣性法則）。</li>
                    <li>つまり、二次形式の本質的な「形（お椀型か鞍型か等）」は、座標の取り方によらず不変な、行列固有の量である。</li>
                    <li>正則な変数変換による標準形の係数の符号の個数は、<InlineMath math="A" /> の符号数 <InlineMath math="(p,n_-,z)" /> に一致する（Theorem 12.4-1）。この符号数から定値性が分類される（Proposition 12.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
