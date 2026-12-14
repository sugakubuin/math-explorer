import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProperMorphisms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数幾何では、多様体そのものよりも、射の性質を考えるほうが便利なことがよくあります。射を「行き先の各点の上に並んだ図形の族」とみなし、族の各メンバーが完備で、しかも点が族の中で逃げていかない、という性質を考えたいのです。</p>

            <p className="leading-relaxed">その性質が固有性です。1 点への射が固有であることが、完備性に対応します。複素数の位相では、コンパクト集合の逆像がコンパクトになる写像にあたります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファイバー積と固有射</h2>

            <p className="leading-relaxed">固有性を述べるには、族を別の多様体の上に移し替える操作が必要です。射 <InlineMath math="f : X \to Y" />、<InlineMath math="g : T \to Y" /> に対して、行き先が同じになる点の組を集めた、次の閉集合を <InlineMath math="X \times_Y T" /> と書きます。</p>

            <BlockMath math="X \times_Y T = \{ (x, t) \mid f(x) = g(t) \}" />

            <p className="leading-relaxed"><InlineMath math="X \times_Y T" /> は <InlineMath math="X \times T" /> の閉集合で、射影 <InlineMath math="X \times_Y T \to T" /> があります。これは、族 <InlineMath math="f" /> を <InlineMath math="g" /> で引き戻して <InlineMath math="T" /> の上の族にしたものと考えられます。どのように引き戻しても像が閉じる、という条件で固有性を定めます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (固有射)">
                <p>射 <InlineMath math="f : X \to Y" /> が、任意の射 <InlineMath math="g : T \to Y" /> に対して射影 <InlineMath math="X \times_Y T \to T" /> が閉写像となるとき、<b>固有</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (固有でない射)">
                <p><InlineMath math="\mathbb{A}^1 \to \{ pt \}" /> は、<InlineMath math="T = \mathbb{A}^1" /> とすると Example 6.1-1 の双曲線で像が閉でなく、固有でない。</p>
            </ContentBox>

            <p className="leading-relaxed">「どのように引き戻しても」という条件は、完備性の定義の「任意の <InlineMath math="Y" /> に対して」にあたります。実際、固有性は完備性の相対版です。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (固有性と完備性)">
                <p><InlineMath math="X" /> が完備であることと、<InlineMath math="X \to \{ pt \}" /> が固有であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \times_{\{ pt \}} T = X \times T" /> なので、定義が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有性の利点は、射の操作と相性がよいことです。合成しても、底を取り替えても、固有なままです。証明は、ファイバー積の分解の計算に尽きます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (固有射の基本性質)">
                <p>(1) 閉部分多様体の埋め込みは固有である。</p>
                <p className="mt-2">(2) 固有射の合成は固有である。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> が固有なら、任意の底の変換 <InlineMath math="X \times_Y T \to T" /> も固有である。</p>
                <p className="mt-2">(4) 固有射は閉写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="X \subset Y" /> が閉なら <InlineMath math="X \times_Y T \cong g^{-1}(X)" /> で、<InlineMath math="T" /> への写像は閉集合の包含である。</p>
                <p className="mt-2">(2) <InlineMath math="X \to Y \to S" /> と <InlineMath math="g : T \to S" /> に対し、<InlineMath math="X \times_S T \to Y \times_S T \to T" /> と分解する。前者は <InlineMath math="X \times_Y (Y \times_S T)" /> の射影で閉、後者も閉である。</p>
                <p className="mt-2">(3) <InlineMath math="(X \times_Y T) \times_T T' \cong X \times_Y T'" /> による。</p>
                <p className="mt-2">(4) <InlineMath math="T = Y" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの性質を組み合わせると、完備な多様体から出る射は、行き先が何であってもすべて固有になります。射をグラフへの埋め込みと射影に分けるのが、定石の手法です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (完備多様体からの射)">
                <p><InlineMath math="X" /> が完備なら、任意の射 <InlineMath math="f : X \to Y" /> は固有である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> はグラフの埋め込み <InlineMath math="X \to X \times Y" /> と射影 <InlineMath math="X \times Y \to Y" /> の合成である。前者は閉埋め込みで固有である。後者は <InlineMath math="X \to \{ pt \}" /> の底の変換なので固有である。Theorem 6.3-1 により合成も固有である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">前の節の結果と合わせると、射影多様体から出る射はすべて固有です。典型的な例を挙げます。</p>

            <ContentBox type="example" title="Example 6.3-2 (射影多様体からの射)">
                <p><InlineMath math="\mathbb{P}^1 \to \mathbb{P}^1" />、<InlineMath math="(s : t) \mapsto (s^2 : t^2)" /> は固有な射である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限射</h2>

            <p className="leading-relaxed">完備でない多様体の間にも、固有な射はあります。たとえば、どの点の上にも有限個の点しかなく、逃げる点がないような射です。環の整拡大として、この性質を定式化します。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (有限射)">
                <p>アフィン多様体の射 <InlineMath math="f : X \to Y" /> が、<InlineMath math="k[X]" /> が <InlineMath math="k[Y]" /> 上整となるとき、<b>有限</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (有限射の例)">
                <p><InlineMath math="\mathbb{A}^1 \to \mathbb{A}^1" />、<InlineMath math="t \mapsto t^2" /> は有限射である。正規化 <InlineMath math="\nu : \tilde{X} \to X" /> も有限射である（Theorem 4.4-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">整拡大では、素イデアルが必ず持ち上がりました。これは幾何の言葉では「行き先の点の上に、必ず点がある」ことです。この性質が底を取り替えても保たれるので、有限射は固有になります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (有限射は固有)">
                <p>アフィン多様体の有限射は固有である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉性は <InlineMath math="T" /> の局所的な性質なので、<InlineMath math="T" /> はアフィンとしてよい。<InlineMath math="X \times_Y T" /> の座標環は <InlineMath math="k[X]" /> と <InlineMath math="k[T]" /> の元で生成され、<InlineMath math="k[T]" /> 上整である。閉集合 <InlineMath math="V(J)" /> の像の閉包は <InlineMath math="V(J \cap k[T])" /> である。整拡大 <InlineMath math="k[T]/(J \cap k[T]) \subset k[X \times_Y T]/J" /> では、素イデアルが持ち上がり、極大イデアルの上には極大イデアルがある（4-12 可換環論 の Theorem 2.3-1）。よって <InlineMath math="V(J) \to V(J \cap k[T])" /> は全射で、像は閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有射とファイバーの大きさの関係にふれておきます。有限射は固有で、整拡大の素イデアルの比較不能性から、各ファイバーは有限集合になります。逆向きの関係もあります。</p>

            <ContentBox type="remark" title="固有射とファイバー">
                <p>固有な射でファイバーがすべて有限なものは、有限射であることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、固有射を定義し、完備多様体からの射と有限射が固有であることを示しました。最後の節では、この先の代数幾何を展望します。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有射は、任意の底の変換後も閉写像となる射である。</li>
                    <li>合成、底の変換、閉埋め込みは固有性を保ち、固有射は閉写像である。</li>
                    <li>完備多様体からの射と、有限射は固有である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
