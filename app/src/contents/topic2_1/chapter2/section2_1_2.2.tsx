import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function LinearIndependenceTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で線形独立・線形従属の定義を学びました。しかし、与えられた複数のベクトルが線形独立かどうかを具体的に判定するにはどうすればよいでしょうか？<br />
                ここでは、連立一次方程式や行列の「行基本変形」を用いた実用的な判定法と、行列の「零空間（カーネル）」を通した理論的な見方について解説します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 行基本変形を用いた判定
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">行基本変形（連立方程式）を用いた判定</h2>

            <p>
                数ベクトル空間 <InlineMath math="\mathbb{R}^m" /> における <InlineMath math="n" /> 個のベクトル <InlineMath math="\boldsymbol{v}_1, \dots, \boldsymbol{v}_n" /> があるとします。<br />
                線形独立性の定義式 <InlineMath math="x_1\boldsymbol{v}_1 + x_2\boldsymbol{v}_2 + \dots + x_n\boldsymbol{v}_n = \boldsymbol{0}" /> を満たす未知のスカラー <InlineMath math="x_1, \dots, x_n" /> を探す問題は、実はこれらを列ベクトルとして並べた行列 <InlineMath math="A = [\boldsymbol{v}_1 \ \boldsymbol{v}_2 \ \dots \ \boldsymbol{v}_n]" /> を用いた連立一次方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> を解くことと同じです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 （行基本変形による線形独立の判定手順）">
                <p>
                    <InlineMath math="m" /> 次元列ベクトル <InlineMath math="\boldsymbol{v}_1, \dots, \boldsymbol{v}_n" /> に対し、これらを列ベクトルとする <InlineMath math="m \times n" /> 行列 <InlineMath math="A = [\boldsymbol{v}_1 \ \dots \ \boldsymbol{v}_n]" /> を作る。<br />
                    この行列 <InlineMath math="A" /> に対して行基本変形を行い、階段行列（行階段形） <InlineMath math="U" /> に変形したときの<strong>ピボット（各行の最も左にある0でない成分）の数</strong>を <InlineMath math="r" /> （行列の階数・ランク）とする。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><InlineMath math="r = n" /> （ピボットの数が元のベクトルの本数と等しい）ならば、これらは<strong>線形独立</strong>である。<br />
                        （連立方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> は自明な解 <InlineMath math="\boldsymbol{x} = \boldsymbol{0}" /> しかもたない）
                    </li>
                    <li><InlineMath math="r < n" /> ならば、これらは<strong>線形従属</strong>である。<br />
                        （自由な変数（パラメータ）が存在し、無数に非自明な解をもつ）
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.2-1 が成り立つ理由は、線形独立性の判定が「<InlineMath math="A\boldsymbol{x}=\boldsymbol{0}" /> が自明な解しかもたないか」という連立一次方程式の問題に翻訳できる点にあります。行基本変形が解集合を変えないことを用いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    連立一次方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> において、行基本変形は解集合を変化させない。変形後の階段行列 <InlineMath math="U" /> において、
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        もし <InlineMath math="r = n" /> であれば、<InlineMath math="n" /> 個のすべての列にピボットが存在する。これは対応する未知数 <InlineMath math="x_1, \dots, x_n" /> （自由度が全くない状態）がすべて <InlineMath math="0" /> と一意に定まることを意味する。よって定義より線形独立である。
                    </li>
                    <li>
                        もし <InlineMath math="r < n" /> であれば、少なくとも <InlineMath math="n - r" /> 個の列にはピボットが存在しない。これらの列に対応する未知数は任意の実数を取れる「自由変数」となる。自由変数を0以外の値に設定すれば、すべてが0ではない非自明な解 <InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> が得られるため、定義より線形従属である。
                    </li>
                </ul>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                判定の手順を、具体的な3本のベクトルで実行してみます。
            </p>


            <ContentBox type="example" title="Example 2.2-1 （線形従属の判定）">
                <p><InlineMath math="\boldsymbol{v}_1=(1,2,1)" />、<InlineMath math="\boldsymbol{v}_2=(0,1,1)" />、<InlineMath math="\boldsymbol{v}_3=(1,3,2)" /> を列とする行列 <InlineMath math="A=\begin{pmatrix}1&0&1\\2&1&3\\1&1&2\end{pmatrix}" /> を行基本変形する。第2行から第1行の2倍を、第3行から第1行を引くと <InlineMath math="\begin{pmatrix}1&0&1\\0&1&1\\0&1&1\end{pmatrix}" />、さらに第3行から第2行を引くと <InlineMath math="\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}" /> となり、階数は <InlineMath math="2<3" /> である。したがって線形従属であり、実際に <InlineMath math="\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=(1,3,2)-(1,3,2)=\boldsymbol{0}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 （線形独立の判定）">
                <p><InlineMath math="(1,0,1)" />、<InlineMath math="(0,1,1)" />、<InlineMath math="(1,1,0)" /> を列とする行列 <InlineMath math="B=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}" /> の行列式を第1行で展開すると <InlineMath math="1\cdot(0-1)-0+1\cdot(0-1)=-2\neq 0" /> となる。したがって階数は <InlineMath math="3" /> であり、3本のベクトルは線形独立である。</p>
            </ContentBox>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                ※とくに、ベクトルが <InlineMath math="m" /> 次元であるとき、ベクトルの本数 <InlineMath math="n" /> が次元を超える <InlineMath math="(n > m)" /> 場合は、階段行列の行数から <InlineMath math="r \leq m < n" /> となるため、「必ず線形従属」になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 零空間との関係
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">零空間（カーネル）との関係</h2>

            <p>
                上の「連立方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> の解」という考え方を、部分空間の言葉で表現したのが「零空間」です。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 （零空間・核空間）">
                <p>
                    <InlineMath math="m \times n" /> 行列 <InlineMath math="A" /> に対して、斉次連立一次方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> を満たすような <InlineMath math="\boldsymbol{x} \in \mathbb{R}^n" /> 全体の集合を <InlineMath math="A" /> の<b>零空間（Null space）</b>または<b>核（Kernel）</b>といい、<InlineMath math="\mathrm{Ker}(A)" /> または <InlineMath math="N(A)" /> と表す。
                </p>
                <BlockMath math="\mathrm{Ker}(A) = \{ \boldsymbol{x} \in \mathbb{R}^n \mid A\boldsymbol{x} = \boldsymbol{0} \}" />
                <p className="mt-2 text-sm">※和とスカラー倍について閉じているため、零空間は <InlineMath math="\mathbb{R}^n" /> の部分空間となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 （零空間の計算）">
                <p>Example 2.2-1 の行列 <InlineMath math="A" /> について <InlineMath math="A\boldsymbol{x}=\boldsymbol{0}" /> を解く。行基本変形の結果から <InlineMath math="x_1+x_3=0" />、<InlineMath math="x_2+x_3=0" /> となり、<InlineMath math="x_3=t" /> とおくと <InlineMath math="\boldsymbol{x}=t(-1,-1,1)" /> である。よって <InlineMath math="\mathrm{Ker}(A)=\mathrm{Span}\{(-1,-1,1)\}" /> であり、これは線形関係式 <InlineMath math="\boldsymbol{v}_1+\boldsymbol{v}_2-\boldsymbol{v}_3=\boldsymbol{0}" /> の係数 <InlineMath math="(1,1,-1)" /> の定数倍に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.2-3 で見たように、行列の零空間を調べることは、列ベクトルの線形関係を調べることそのものです。この対応を、線形独立性の言葉で正確に述べると次のようになります。
            </p>


            <ContentBox type="theorem" title="Theorem 2.2-1 （線形独立と零空間の自明性）">
                <p>
                    行列 <InlineMath math="A = [\boldsymbol{v}_1 \ \dots \ \boldsymbol{v}_n]" /> の列ベクトルが<strong>線形独立</strong>である必要十分条件は、その零空間が零ベクトルのみからなること（自明であること）、すなわち
                </p>
                <BlockMath math="\mathrm{Ker}(A) = \{\boldsymbol{0}\}" />
                <p>
                    となることである。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 2.2-1 は、定義式の左辺を行列の積として書き直すだけで得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> という式は、成分表示すると <InlineMath math="x_1\boldsymbol{v}_1 + \dots + x_n\boldsymbol{v}_n = \boldsymbol{0}" /> という線形結合の式に他ならない。<br />
                    列ベクトルが線形独立であるということは、この線形結合の式が成り立つのが <InlineMath math="x_1 = \dots = x_n = 0" /> （すなわち <InlineMath math="\boldsymbol{x} = \boldsymbol{0}" />）の場合に限るということと同値である。<br />
                    これはまさに、方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> を満たす解 <InlineMath math="\boldsymbol{x}" /> が <InlineMath math="\boldsymbol{0}" /> のみであること、すなわち <InlineMath math="\mathrm{Ker}(A) = \{\boldsymbol{0}\}" /> と同値である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                零空間による判定を、Example 2.2-2 の行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 2.2-4 （零空間による判定の対比）">
                <p>Example 2.2-2 の行列 <InlineMath math="B" /> は <InlineMath math="\det B=-2\neq 0" /> より <InlineMath math="B\boldsymbol{x}=\boldsymbol{0}" /> は自明な解のみをもち、<InlineMath math="\mathrm{Ker}(B)=\{\boldsymbol{0}\}" /> であるから列は線形独立である。一方 Example 2.2-3 の行列 <InlineMath math="A" /> は <InlineMath math="\mathrm{Ker}(A)\neq\{\boldsymbol{0}\}" /> であるから列は線形従属である。零空間が零のみかどうかで、両者が区別される。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトルの本数と次元の関係</h2>

            <ContentBox type="proposition" title="Proposition 2.2-2 （次元を超える本数のベクトルは線形従属）">
                <p><InlineMath math="\mathbb{R}^m" /> の <InlineMath math="n" /> 本のベクトル <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> は、<InlineMath math="n>m" /> ならば線形従属である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.2-2 は、本数が次元より多ければ、計算するまでもなく線形従属であることを保証します。その理由は、階数が行数を超えられないことにあります。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>列ベクトルを並べた <InlineMath math="m\times n" /> 行列の階数は行数 <InlineMath math="m" /> 以下である。<InlineMath math="n>m" /> のとき階数は <InlineMath math="n" /> 未満なので、斉次連立方程式 <InlineMath math="A\boldsymbol{x}=\boldsymbol{0}" /> には自由変数が存在し、自明でない解をもつ。これは Theorem 2.2-1 により列ベクトルが線形従属であることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                本数が次元を超える具体例を見てみましょう。
            </p>


            <ContentBox type="example" title={<span>Example 2.2-5 （<InlineMath math="\mathbb{R}^2" /> の3本のベクトル）</span>}>
                <p><InlineMath math="\mathbb{R}^2" /> の3本のベクトル <InlineMath math="(1,0)" />、<InlineMath math="(0,1)" />、<InlineMath math="(1,1)" /> については、<InlineMath math="(1,0)+(0,1)-(1,1)=(0,0)" /> という自明でない関係式が成り立つので線形従属である。これは Proposition 2.2-2 の <InlineMath math="n=3>m=2" /> の場合に対応する。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                ここまでの判定法を、実際にどう使い分けるかを補足しておきます。
            </p>

            <ContentBox type="remark" title="判定の手順と使い分け">
                <p>実際に線形独立性を調べるときは、行列を作って行基本変形を行うのが基本の手順です。ベクトルの本数が次元より多いとき（Proposition 2.2-2）は計算をするまでもなく線形従属と分かるため、まず本数と次元を比べる習慣をつけると効率的です。ベクトルの本数が次元と等しい場合には、行列式が <InlineMath math="0" /> でないかどうかで判定することもできます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「線形独立の判定法」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「基底の定義と性質」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>数ベクトルが線形独立かどうかは、それらを並べた行列を階段行列に変形し、<strong>ピボットの数がベクトルの本数と等しいか</strong>を見ることで判定できる（Proposition 2.2-1）。</li>
                    <li><InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> を満たすベクトル <InlineMath math="\boldsymbol{x}" /> の集まりを<strong>零空間</strong>と呼ぶ（Definition 2.2-1）。</li>
                    <li>「列ベクトルが線形独立である」ことと「零空間が <InlineMath math="\{\boldsymbol{0}\}" /> のみである」ことは全く同じ事実を別の見方で言い換えたものである（Theorem 2.2-1）。</li>
                    <li><InlineMath math="\mathbb{R}^m" /> の <InlineMath math="m" /> 個を超える本数のベクトルは必ず線形従属となる（Proposition 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
