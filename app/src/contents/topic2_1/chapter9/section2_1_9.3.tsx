import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function GramSchmidtExample() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                定理でアルゴリズムの流れ（直交化と正規化の繰り返し）が理解できたところで、実際に <InlineMath math="\mathbb{R}^3" /> の空間で具体的なベクトルを用いて手を動かしてみましょう。<br />
                グラム＝シュミット法は計算過程で分数が頻出するため、慎重な計算が求められます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数ベクトル空間と多項式空間での計算</h2>

            <ContentBox type="example" title="Example 9.3-1 （3次元数ベクトル空間における正規直交基底の構成）">
                <p>
                    <InlineMath math="\mathbb{R}^3" /> における次の3つの線形独立なベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3" /> から出発し、グラム＝シュミット法を用いて正規直交基底 <InlineMath math="\{ \boldsymbol{u}_1, \boldsymbol{u}_2, \boldsymbol{u}_3 \}" /> を構成する。
                </p>
                <BlockMath math="\boldsymbol{v}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \quad \boldsymbol{v}_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \quad \boldsymbol{v}_3 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-6 mb-2">Step 1: <InlineMath math="\boldsymbol{u}_1" /> の決定</h3>
                <p>
                    最初のベクトル <InlineMath math="\boldsymbol{v}_1" /> を単に正規化（長さを1に）する。<br />
                    <InlineMath math="\boldsymbol{v}_1" /> のノルムは <InlineMath math="\| \boldsymbol{v}_1 \| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}" /> である。
                </p>
                <BlockMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}" />

                <h3 className="text-lg font-bold mt-6 mb-2">Step 2: <InlineMath math="\boldsymbol{u}_2" /> の決定</h3>
                <p>
                    まず <InlineMath math="\boldsymbol{v}_2" /> から、<InlineMath math="\boldsymbol{u}_1" /> 方向の直交射影成分を引き算し、直交する成分 <InlineMath math="\boldsymbol{w}_2" /> を作る。
                </p>
                <BlockMath math="\boldsymbol{w}_2 = \boldsymbol{v}_2 - \langle \boldsymbol{v}_2, \boldsymbol{u}_1 \rangle \boldsymbol{u}_1" />
                <p>
                    内積 <InlineMath math="\langle \boldsymbol{v}_2, \boldsymbol{u}_1 \rangle" /> を計算する。
                </p>
                <BlockMath math="\langle \boldsymbol{v}_2, \boldsymbol{u}_1 \rangle = 1 \cdot \frac{1}{\sqrt{2}} + 0 \cdot \frac{1}{\sqrt{2}} + 1 \cdot 0 = \frac{1}{\sqrt{2}}" />
                <p>これを代入して引き算を実行する。</p>
                <BlockMath math="\begin{aligned} \boldsymbol{w}_2 &= \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{\sqrt{2}} \left( \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} \right) \\ &= \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{2} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1/2 \\ -1/2 \\ 1 \end{pmatrix} \end{aligned}" />
                <p>
                    得られた <InlineMath math="\boldsymbol{w}_2" /> のノルムを計算して正規化する。
                </p>
                <BlockMath math="\begin{aligned} \| \boldsymbol{w}_2 \| &= \sqrt{(1/2)^2 + (-1/2)^2 + 1^2} \\ &= \sqrt{1/4 + 1/4 + 1} = \sqrt{6/4} = \frac{\sqrt{6}}{2} \end{aligned}" />
                <BlockMath math="\boldsymbol{u}_2 = \frac{1}{\| \boldsymbol{w}_2 \|} \boldsymbol{w}_2 = \frac{2}{\sqrt{6}} \begin{pmatrix} 1/2 \\ -1/2 \\ 1 \end{pmatrix} = \frac{1}{\sqrt{6}} \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}" />
                <h3 className="text-lg font-bold mt-6 mb-2">Step 3: <InlineMath math="\boldsymbol{u}_3" /> の決定</h3>
                <p>
                    最後に <InlineMath math="\boldsymbol{v}_3" /> から、<InlineMath math="\boldsymbol{u}_1" /> 方向の射影と <InlineMath math="\boldsymbol{u}_2" /> 方向の射影の両方を引き算し、<InlineMath math="\boldsymbol{w}_3" /> を作る。
                </p>
                <BlockMath math="\boldsymbol{w}_3 = \boldsymbol{v}_3 - \langle \boldsymbol{v}_3, \boldsymbol{u}_1 \rangle \boldsymbol{u}_1 - \langle \boldsymbol{v}_3, \boldsymbol{u}_2 \rangle \boldsymbol{u}_2" />
                <p>必要な2つの内積を先に計算する。</p>
                <BlockMath math="\langle \boldsymbol{v}_3, \boldsymbol{u}_1 \rangle = 0 \cdot \frac{1}{\sqrt{2}} + 1 \cdot \frac{1}{\sqrt{2}} + 1 \cdot 0 = \frac{1}{\sqrt{2}}" />
                <BlockMath math="\langle \boldsymbol{v}_3, \boldsymbol{u}_2 \rangle = 0 \cdot \frac{1}{\sqrt{6}} + 1 \cdot \left(\frac{-1}{\sqrt{6}}\right) + 1 \cdot \frac{2}{\sqrt{6}} = \frac{1}{\sqrt{6}}" />
                <p>これらを代入して引き算を実行する。</p>
                <BlockMath math="\boldsymbol{w}_3 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} - \frac{1}{\sqrt{2}} \left( \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} \right) - \frac{1}{\sqrt{6}} \left( \frac{1}{\sqrt{6}} \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix} \right)" />
                <BlockMath math="\begin{aligned} \boldsymbol{w}_3 &= \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} - \frac{1}{2} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} - \frac{1}{6} \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix} \\ &= \begin{pmatrix} 0 - 1/2 - 1/6 \\ 1 - 1/2 + 1/6 \\ 1 - 0 - 2/6 \end{pmatrix} \\ &= \begin{pmatrix} -4/6 \\ 4/6 \\ 4/6 \end{pmatrix} = \begin{pmatrix} -2/3 \\ 2/3 \\ 2/3 \end{pmatrix} \end{aligned}" />
                <p>
                    この <InlineMath math="\boldsymbol{w}_3" /> のノルムを計算し、正規化する。
                </p>
                <BlockMath math="\begin{aligned} \| \boldsymbol{w}_3 \| &= \sqrt{(-2/3)^2 + (2/3)^2 + (2/3)^2} \\ &= \sqrt{12/9} = \frac{\sqrt{12}}{3} = \frac{2\sqrt{3}}{3} \end{aligned}" />
                <BlockMath math="\begin{aligned} \boldsymbol{u}_3 &= \frac{1}{\| \boldsymbol{w}_3 \|} \boldsymbol{w}_3 = \frac{3}{2\sqrt{3}} \begin{pmatrix} -2/3 \\ 2/3 \\ 2/3 \end{pmatrix} \\ &= \frac{\sqrt{3}}{2} \begin{pmatrix} -2/3 \\ 2/3 \\ 2/3 \end{pmatrix} = \frac{1}{\sqrt{3}} \begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix} \end{aligned}" />

                <h3 className="text-lg font-bold mt-6 mb-2">結論</h3>
                <p>以上より、求める正規直交基底は次の3つのベクトル群となる。</p>
                <BlockMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \quad \boldsymbol{u}_2 = \frac{1}{\sqrt{6}} \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}, \quad \boldsymbol{u}_3 = \frac{1}{\sqrt{3}} \begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}" />
                <p className="mt-2 text-sm text-slate-500">
                    （※ 最後に <InlineMath math="\langle \boldsymbol{u}_1, \boldsymbol{u}_2 \rangle" /> や <InlineMath math="\langle \boldsymbol{u}_2, \boldsymbol{u}_3 \rangle" /> がきちんと <InlineMath math="0" /> になるか、また各ノルムが <InlineMath math="1" /> になるかを計算して検算すると安心である。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-2 （多項式空間の直交化）">
                <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> に内積 <InlineMath math="\displaystyle \langle f,g\rangle=\int_{-1}^1fg\,dx" /> を入れ、<InlineMath math="1,x,x^2" /> を直交化する。<InlineMath math="\|1\|^2=2" /> より <InlineMath math="\boldsymbol{u}_1=1/\sqrt{2}" /> である。<InlineMath math="\displaystyle \langle x,\boldsymbol{u}_1\rangle=\int_{-1}^1\frac{x}{\sqrt{2}}\,dx=0" /> であるから <InlineMath math="\boldsymbol{w}_2=x" /> で、<InlineMath math="\|x\|^2=\frac{2}{3}" /> より <InlineMath math="\boldsymbol{u}_2=\sqrt{3/2}\,x" /> である。<InlineMath math="\displaystyle \langle x^2,\boldsymbol{u}_1\rangle\boldsymbol{u}_1=\frac{1}{2}\int_{-1}^1x^2\,dx=\frac{1}{3}" />、<InlineMath math="\langle x^2,\boldsymbol{u}_2\rangle=0" /> より <InlineMath math="\boldsymbol{w}_3=x^2-\frac{1}{3}" /> であり、<InlineMath math="\displaystyle \|\boldsymbol{w}_3\|^2=\int_{-1}^1\left(x^2-\frac{1}{3}\right)^2dx=\frac{2}{5}-\frac{4}{9}+\frac{2}{9}=\frac{8}{45}" /> であるから <InlineMath math="\boldsymbol{u}_3=\sqrt{45/8}\,\left(x^2-\frac{1}{3}\right)" /> となる。これはルジャンドル多項式を正規化したものである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">正規直交基底の存在と部分空間</h2>

            <ContentBox type="corollary" title="Corollary 9.3-1 （正規直交基底の存在）">
                <p>有限次元内積空間は正規直交基底をもち、任意の正規直交系は正規直交基底に拡張できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 9.3-1 は、直交化の手順によって正規直交基底が必ず作れることを保証します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>任意の基底にグラム＝シュミットの直交化定理（Theorem 9.2-1）を適用すれば正規直交基底が得られる。正規直交系 <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_k" /> は線形独立であるから、Theorem 2.4-1 により基底 <InlineMath math="\boldsymbol{u}_1,\dots,\boldsymbol{u}_k,\boldsymbol{v}_{k+1},\dots,\boldsymbol{v}_n" /> に拡張できる。これにグラム＝シュミットの直交化定理を適用すると、最初の <InlineMath math="k" /> 個は既に正規直交なので変わらず（<InlineMath math="\boldsymbol{w}_i=\boldsymbol{u}_i" />）、残りが直交化されて正規直交基底が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                平面の正規直交基底を、実際に求めてみましょう。
            </p>


            <ContentBox type="example" title="Example 9.3-3 （平面の正規直交基底）">
                <p><InlineMath math="\mathbb{R}^3" /> の平面 <InlineMath math="x+y+z=0" /> の基底 <InlineMath math="\boldsymbol{v}_1=(1,-1,0)" />、<InlineMath math="\boldsymbol{v}_2=(0,1,-1)" /> を直交化する。<InlineMath math="\boldsymbol{u}_1=(1,-1,0)/\sqrt{2}" /> であり、<InlineMath math="\langle\boldsymbol{v}_2,\boldsymbol{u}_1\rangle=-1/\sqrt{2}" /> より <InlineMath math="\boldsymbol{w}_2=(0,1,-1)+\frac{1}{2}(1,-1,0)=(\tfrac12,\tfrac12,-1)" /> となる。<InlineMath math="\|\boldsymbol{w}_2\|^2=\frac{3}{2}" /> であるから <InlineMath math="\boldsymbol{u}_2=(1,1,-2)/\sqrt{6}" /> を得る。<InlineMath math="\boldsymbol{u}_1,\boldsymbol{u}_2" /> はいずれも <InlineMath math="x+y+z=0" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                計算を楽にするコツを補足します。
            </p>



            <ContentBox type="remark" title="計算のテクニック">
                <p>
                    途中のステップで頻繁に「ルート」の付いた分数を扱うことになりますが、グラム＝シュミット法では<strong>「各ステップで作った <InlineMath math="\boldsymbol{u}_i" /> を平方根のまま持ち回る」</strong>よりも、次のように計算する方がミスを減らせる場合があります。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-1">
                    <li><InlineMath math="\boldsymbol{v}_i" /> から「<InlineMath math="\boldsymbol{u}" />方向の射影」を引く公式は、<InlineMath math="\langle \boldsymbol{v}, \boldsymbol{u} \rangle \boldsymbol{u}" /> と書かれます。</li>
                    <li>ここで <InlineMath math="\boldsymbol{u} = \frac{\boldsymbol{w}}{\|\boldsymbol{w}\|}" /> を代入すると、<InlineMath math="\langle \boldsymbol{v}, \frac{\boldsymbol{w}}{\|\boldsymbol{w}\|} \rangle \frac{\boldsymbol{w}}{\|\boldsymbol{w}\|} = \frac{\langle \boldsymbol{v}, \boldsymbol{w} \rangle}{\|\boldsymbol{w}\|^2} \boldsymbol{w} = \frac{\langle \boldsymbol{v}, \boldsymbol{w} \rangle}{\langle \boldsymbol{w}, \boldsymbol{w} \rangle} \boldsymbol{w}" /> になります。</li>
                    <li>つまり、「正規化する前のベクトル <InlineMath math="\boldsymbol{w}" />」を使って内積の比を計算することで、平方根（ルート）を一切経由せずに引き算の係数を求めることができます。</li>
                </ol>
                <p className="mt-2">
                    実際、上の計算でも代入直後にルート同士が掛け算されて分母が整数に戻っています。この「未正規化ベクトルによる射影公式」は、プログラムでアルゴリズムを実装する際にも重宝されます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「グラム＝シュミット法の計算例」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「QR分解」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>グラム＝シュミット法は、紙の上で手計算を行うと分数が複雑になりやすいため、各ステップで確実に「直交成分だけが残っている（内積が <InlineMath math="0" /> になる）」ことを検算しながら進めることが重要である。</li>
                    <li>最終的に得られるベクトル群は、元のベクトル群と同じ部分空間を保ったまま、向きを完全に直交させ、長さを <InlineMath math="1" /> に統一した「理想的な基底」となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
